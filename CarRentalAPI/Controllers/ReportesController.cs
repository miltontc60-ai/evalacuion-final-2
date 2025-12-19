using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CarRentalAPI.Data;

namespace CarRentalAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReportesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ReportesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Reportes/contratos-por-cliente
        [HttpGet("contratos-por-cliente")]
        public async Task<ActionResult<object>> GetContratosPorCliente()
        {
            var reporte = await _context.Clientes
                .Include(c => c.Contratos)
                    .ThenInclude(ct => ct.Vehiculo)
                .Select(c => new
                {
                    ClienteId = c.Id,
                    ClienteNombre = c.Nombre,
                    ClienteCedula = c.Cedula,
                    TotalContratos = c.Contratos.Count,
                    MontoTotal = c.Contratos.Sum(ct => ct.Total),
                    Contratos = c.Contratos.Select(ct => new
                    {
                        ct.Id,
                        ct.FechaInicio,
                        ct.FechaFin,
                        ct.Total,
                        ct.Estado,
                        Vehiculo = ct.Vehiculo != null ? $"{ct.Vehiculo.Marca} {ct.Vehiculo.Modelo} - {ct.Vehiculo.Placa}" : "N/A"
                    }).ToList()
                })
                .Where(c => c.TotalContratos > 0)
                .OrderByDescending(c => c.TotalContratos)
                .ToListAsync();

            return Ok(reporte);
        }

        // GET: api/Reportes/resumen
        [HttpGet("resumen")]
        public async Task<ActionResult<object>> GetResumen()
        {
            var totalClientes = await _context.Clientes.CountAsync();
            var totalVehiculos = await _context.Vehiculos.CountAsync();
            var vehiculosDisponibles = await _context.Vehiculos.CountAsync(v => v.Estado == "Disponible");
            var vehiculosAlquilados = await _context.Vehiculos.CountAsync(v => v.Estado == "Alquilado");
            var contratosActivos = await _context.Contratos.CountAsync(c => c.Estado == "Activo");
            var contratosFinalizados = await _context.Contratos.CountAsync(c => c.Estado == "Finalizado");
            var ingresosTotales = await _context.Pagos.SumAsync(p => p.Monto);

            return Ok(new
            {
                TotalClientes = totalClientes,
                TotalVehiculos = totalVehiculos,
                VehiculosDisponibles = vehiculosDisponibles,
                VehiculosAlquilados = vehiculosAlquilados,
                ContratosActivos = contratosActivos,
                ContratosFinalizados = contratosFinalizados,
                IngresosTotales = ingresosTotales
            });
        }
    }
}
