using System.ComponentModel.DataAnnotations;

namespace GestionTareasAPI.Models
{
    public class Tarea
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "El título es obligatorio")]
        [StringLength(100, ErrorMessage = "El título no puede superar los 100 caracteres")]
        public string Titulo { get; set; } = string.Empty;

        [StringLength(500, ErrorMessage = "La descripción no puede superar los 500 caracteres")]
        public string Descripcion { get; set; } = string.Empty;

        [Required(ErrorMessage = "La prioridad es obligatoria")]
        public PrioridadTarea Prioridad { get; set; } = PrioridadTarea.Media;

        [Required(ErrorMessage = "El estado es obligatorio")]
        public EstadoTarea Estado { get; set; } = EstadoTarea.Pendiente;

        public DateTime FechaCreacion { get; set; } = DateTime.Now;
    }
}
