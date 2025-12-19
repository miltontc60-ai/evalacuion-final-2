using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CarRentalAPI.Data;
using CarRentalAPI.Models;

namespace CarRentalAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContratosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ContratosController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Contratos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Contrato>>> GetContratos()
        {
            return await _context.Contratos
                .Include(c => c.Cliente)
                .Include(c => c.Vehiculo)
                .ToListAsync();
        }

        // GET: api/Contratos/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Contrato>> GetContrato(int id)
        {
            var contrato = await _context.Contratos
                .Include(c => c.Cliente)
                .Include(c => c.Vehiculo)
                .FirstOrDefaultAsync(c => c.Id == id);

            if (contrato == null)
            {
                return NotFound();
            }

            return contrato;
        }

        // POST: api/Contratos
        [HttpPost]
        public async Task<ActionResult<Contrato>> PostContrato(Contrato contrato)
        {
            // Validar que el vehículo esté disponible
            var vehiculo = await _context.Vehiculos.FindAsync(contrato.VehiculoId);
            if (vehiculo == null)
            {
                return BadRequest("El vehículo no existe.");
            }

            if (vehiculo.Estado != "Disponible")
            {
                return BadRequest("El vehículo no está disponible para alquiler.");
            }

            // Calcular el total basado en los días de alquiler
            var dias = (contrato.FechaFin - contrato.FechaInicio).Days;
            if (dias <= 0) dias = 1;
            contrato.Total = dias * vehiculo.PrecioDia;
            contrato.Estado = "Activo";

            // Cambiar estado del vehículo a Alquilado
            vehiculo.Estado = "Alquilado";
            _context.Entry(vehiculo).State = EntityState.Modified;

            _context.Contratos.Add(contrato);
            await _context.SaveChangesAsync();

            // Cargar las relaciones para la respuesta
            await _context.Entry(contrato).Reference(c => c.Cliente).LoadAsync();
            await _context.Entry(contrato).Reference(c => c.Vehiculo).LoadAsync();

            return CreatedAtAction(nameof(GetContrato), new { id = contrato.Id }, contrato);
        }

        // PUT: api/Contratos/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutContrato(int id, Contrato contrato)
        {
            if (id != contrato.Id)
            {
                return BadRequest();
            }

            _context.Entry(contrato).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ContratoExists(id))
                {
                    return NotFound();
                }
                throw;
            }

            return NoContent();
        }

        // PUT: api/Contratos/5/finalizar
        [HttpPut("{id}/finalizar")]
        public async Task<IActionResult> FinalizarContrato(int id)
        {
            var contrato = await _context.Contratos.FindAsync(id);
            if (contrato == null)
            {
                return NotFound();
            }

            if (contrato.Estado == "Finalizado")
            {
                return BadRequest("El contrato ya está finalizado.");
            }

            // Cambiar estado del contrato a Finalizado
            contrato.Estado = "Finalizado";

            // Cambiar estado del vehículo a Disponible
            var vehiculo = await _context.Vehiculos.FindAsync(contrato.VehiculoId);
            if (vehiculo != null)
            {
                vehiculo.Estado = "Disponible";
                _context.Entry(vehiculo).State = EntityState.Modified;
            }

            _context.Entry(contrato).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Contratos/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteContrato(int id)
        {
            var contrato = await _context.Contratos.FindAsync(id);
            if (contrato == null)
            {
                return NotFound();
            }

            // Si el contrato está activo, liberar el vehículo
            if (contrato.Estado == "Activo")
            {
                var vehiculo = await _context.Vehiculos.FindAsync(contrato.VehiculoId);
                if (vehiculo != null)
                {
                    vehiculo.Estado = "Disponible";
                    _context.Entry(vehiculo).State = EntityState.Modified;
                }
            }

            _context.Contratos.Remove(contrato);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ContratoExists(int id)
        {
            return _context.Contratos.Any(e => e.Id == id);
        }
    }
}
