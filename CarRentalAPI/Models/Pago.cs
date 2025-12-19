namespace CarRentalAPI.Models
{
    public class Pago
    {
        public int Id { get; set; }
        public int ContratoId { get; set; }
        public DateTime Fecha { get; set; }
        public decimal Monto { get; set; }
        
        public Contrato? Contrato { get; set; }
    }
}
