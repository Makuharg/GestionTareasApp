using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GestionTareasAPI.Data;
using GestionTareasAPI.Models;

namespace GestionTareasAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TareasController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TareasController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/tareas — Obtener todas las tareas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Tarea>>> GetTareas()
        {
            var tareas = await _context.Tareas
                .OrderByDescending(t => t.FechaCreacion)
                .ToListAsync();

            return Ok(tareas);
        }

        // GET: api/tareas/5 — Obtener una tarea por ID
        [HttpGet("{id}")]
        public async Task<ActionResult<Tarea>> GetTarea(int id)
        {
            var tarea = await _context.Tareas.FindAsync(id);

            if (tarea == null)
            {
                return NotFound(new { mensaje = "Tarea no encontrada" });
            }

            return Ok(tarea);
        }

        // GET: api/tareas/estado/Pendiente — Filtrar por estado
        [HttpGet("estado/{estado}")]
        public async Task<ActionResult<IEnumerable<Tarea>>> GetTareasPorEstado(EstadoTarea estado)
        {
            var tareas = await _context.Tareas
                .Where(t => t.Estado == estado)
                .OrderByDescending(t => t.FechaCreacion)
                .ToListAsync();

            return Ok(tareas);
        }

        // GET: api/tareas/prioridad/Alta — Filtrar por prioridad
        [HttpGet("prioridad/{prioridad}")]
        public async Task<ActionResult<IEnumerable<Tarea>>> GetTareasPorPrioridad(PrioridadTarea prioridad)
        {
            var tareas = await _context.Tareas
                .Where(t => t.Prioridad == prioridad)
                .OrderByDescending(t => t.FechaCreacion)
                .ToListAsync();

            return Ok(tareas);
        }

        // POST: api/tareas — Crear una tarea nueva
        [HttpPost]
        public async Task<ActionResult<Tarea>> CrearTarea(Tarea tarea)
        {
            tarea.FechaCreacion = DateTime.Now;

            _context.Tareas.Add(tarea);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetTarea), new { id = tarea.Id }, tarea);
        }

        // PUT: api/tareas/5 — Actualizar una tarea
        [HttpPut("{id}")]
        public async Task<IActionResult> ActualizarTarea(int id, Tarea tarea)
        {
            if (id != tarea.Id)
            {
                return BadRequest(new { mensaje = "El ID no coincide" });
            }

            _context.Entry(tarea).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Tareas.Any(t => t.Id == id))
                {
                    return NotFound(new { mensaje = "Tarea no encontrada" });
                }
                throw;
            }

            return NoContent();
        }

        // DELETE: api/tareas/5 — Eliminar una tarea
        [HttpDelete("{id}")]
        public async Task<IActionResult> EliminarTarea(int id)
        {
            var tarea = await _context.Tareas.FindAsync(id);

            if (tarea == null)
            {
                return NotFound(new { mensaje = "Tarea no encontrada" });
            }

            _context.Tareas.Remove(tarea);
            await _context.SaveChangesAsync();

            return Ok(new { mensaje = "Tarea eliminada correctamente" });
        }
    }
}