namespace CarRentalAPI.Models
{
    public class Contrato
    {
        public int Id { get; set; }
        public int ClienteId { get; set; }
        public int VehiculoId { get; set; }
        public DateTime FechaInicio { get; set; }
        public DateTime FechaFin { get; set; }
        public decimal Total { get; set; }
        public string Estado { get; set; } = "Activo"; // Activo/Finalizado
        
        public Cliente? Cliente { get; set; }
        public Vehiculo? Vehiculo { get; set; }
        public ICollection<Pago> Pagos { get; set; } = new List<Pago>();
    }
}
