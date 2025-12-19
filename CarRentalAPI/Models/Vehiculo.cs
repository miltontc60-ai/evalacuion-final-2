namespace CarRentalAPI.Models
{
    public class Vehiculo
    {
        public int Id { get; set; }
        public string Marca { get; set; } = string.Empty;
        public string Modelo { get; set; } = string.Empty;
        public string Placa { get; set; } = string.Empty;
        public decimal PrecioDia { get; set; }
        public string Estado { get; set; } = "Disponible"; // Disponible/Alquilado
        
        public ICollection<Contrato> Contratos { get; set; } = new List<Contrato>();
    }
}
