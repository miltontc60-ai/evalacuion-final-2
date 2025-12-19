namespace CarRentalAPI.Models
{
    public class Cliente
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Cedula { get; set; } = string.Empty;
        public string Licencia { get; set; } = string.Empty;
        public string Telefono { get; set; } = string.Empty;
        
        public ICollection<Contrato> Contratos { get; set; } = new List<Contrato>();
    }
}
