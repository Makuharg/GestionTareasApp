/* ═══════════════════════════════════════════
   app.js — Frontend de Gestión de Tareas v2
   Mejoras: búsqueda, orden, contadores, animaciones
   ═══════════════════════════════════════════ */

// ══════════════════════════════════════════
// CONFIGURACIÓN
// Cambiá el puerto si tu API usa uno diferente
// ══════════════════════════════════════════
const API_URL = "https://localhost:7278/api/tareas";

// ══════════════════════════════════════════
// VARIABLES GLOBALES
// ══════════════════════════════════════════

// Referencias a elementos del HTML
const tareasLista = document.getElementById("tareasLista");
const taskCounter = document.getElementById("taskCounter");
const modalOverlay = document.getElementById("modalOverlay");
const modalTitulo = document.getElementById("modalTitulo");
const btnNueva = document.getElementById("btnNueva");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");
const modalCerrar = document.getElementById("modalCerrar");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

// Campos del formulario
const inputId = document.getElementById("tareaId");
const inputTitulo = document.getElementById("titulo");
const inputDescripcion = document.getElementById("descripcion");
const inputPrioridad = document.getElementById("prioridad");
const inputEstado = document.getElementById("estado");

// Estado de la aplicación
// Guardamos todas las tareas en memoria para poder filtrar/buscar/ordenar
// sin hacer peticiones a la API cada vez
let todasLasTareas = [];
let filtroActual = "todas";


// ══════════════════════════════════════════
// INICIALIZACIÓN
// ══════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  // Cargar tareas al arrancar
  cargarTareas();

  // Eventos de botones
  btnNueva.addEventListener("click", abrirModalNueva);
  btnGuardar.addEventListener("click", guardarTarea);
  btnCancelar.addEventListener("click", cerrarModal);
  modalCerrar.addEventListener("click", cerrarModal);

  // Cerrar modal al hacer clic fuera
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) cerrarModal();
  });

  // NUEVO — Cerrar modal con la tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModal();
  });

  // Configurar filtros
  initFiltros();

  // NUEVO — Evento de búsqueda
  // "input" se dispara cada vez que el usuario escribe algo
  searchInput.addEventListener("input", () => {
    // Aplicamos filtros y búsqueda sobre los datos que ya tenemos en memoria
    aplicarFiltrosYMostrar();
  });

  // NUEVO — Evento de cambio de orden
  sortSelect.addEventListener("change", () => {
    aplicarFiltrosYMostrar();
  });
});


// ══════════════════════════════════════════
// CARGAR TAREAS DESDE LA API
// Guarda todas las tareas en memoria y las muestra
// ══════════════════════════════════════════
async function cargarTareas() {
  try {
    const response = await fetch(API_URL);
    const tareas = await response.json();

    // Guardamos en la variable global para poder filtrar/buscar sin ir a la API
    todasLasTareas = tareas;

    // Actualizar contadores de los filtros
    actualizarContadores(tareas);

    // Aplicar filtros actuales y mostrar
    aplicarFiltrosYMostrar();
  } catch (error) {
    console.error("Error al cargar tareas:", error);
    tareasLista.innerHTML = '<div class="tareas-vacia">Error al conectar con la API. ¿Está corriendo el backend?</div>';
    taskCounter.textContent = "Error de conexión";
  }
}


// ══════════════════════════════════════════
// APLICAR FILTROS, BÚSQUEDA Y ORDEN (NUEVO)
// Filtra, busca y ordena las tareas en memoria
// sin hacer peticiones adicionales a la API
// ══════════════════════════════════════════
function aplicarFiltrosYMostrar() {
  let tareas = [...todasLasTareas]; // Copiamos el array para no modificar el original

  // 1. FILTRAR por estado
  if (filtroActual !== "todas") {
    tareas = tareas.filter((t) => t.estado === filtroActual);
  }

  // 2. BUSCAR por título
  // Obtenemos el texto del buscador y lo pasamos a minúsculas
  const busqueda = searchInput.value.trim().toLowerCase();
  if (busqueda) {
    // .filter() devuelve solo las tareas cuyo título contiene el texto buscado
    // .toLowerCase() hace que la búsqueda no sea sensible a mayúsculas/minúsculas
    // .includes() revisa si un string contiene otro string
    tareas = tareas.filter((t) =>
      t.titulo.toLowerCase().includes(busqueda) ||
      t.descripcion.toLowerCase().includes(busqueda)
    );
  }

  // 3. ORDENAR según la opción seleccionada
  const orden = sortSelect.value;
  tareas = ordenarTareas(tareas, orden);

  // 4. Mostrar el resultado
  mostrarTareas(tareas);
}


// ══════════════════════════════════════════
// ORDENAR TAREAS (NUEVO)
// Ordena el array según el criterio seleccionado
// ══════════════════════════════════════════
function ordenarTareas(tareas, criterio) {
  // Mapas de valores numéricos para poder comparar prioridades y estados
  // "Alta" vale 2, "Media" vale 1, "Baja" vale 0
  const prioridadValor = { Baja: 0, Media: 1, Alta: 2 };
  const estadoValor = { Pendiente: 0, EnProgreso: 1, Completada: 2 };

  // .sort() ordena el array comparando pares de elementos (a, b)
  // Si retorna negativo, "a" va primero
  // Si retorna positivo, "b" va primero
  // Si retorna 0, quedan igual
  switch (criterio) {
    case "fecha-desc":
      // Más recientes primero — compara las fechas de mayor a menor
      return tareas.sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion));

    case "fecha-asc":
      // Más antiguas primero — compara las fechas de menor a mayor
      return tareas.sort((a, b) => new Date(a.fechaCreacion) - new Date(b.fechaCreacion));

    case "prioridad-desc":
      // Alta primero — usa el mapa de valores para comparar
      return tareas.sort((a, b) => prioridadValor[b.prioridad] - prioridadValor[a.prioridad]);

    case "prioridad-asc":
      // Baja primero
      return tareas.sort((a, b) => prioridadValor[a.prioridad] - prioridadValor[b.prioridad]);

    case "estado":
      // Pendiente → En progreso → Completada
      return tareas.sort((a, b) => estadoValor[a.estado] - estadoValor[b.estado]);

    default:
      return tareas;
  }
}


// ══════════════════════════════════════════
// ACTUALIZAR CONTADORES DE FILTROS (NUEVO)
// Muestra cuántas tareas hay en cada estado
// ══════════════════════════════════════════
function actualizarContadores(tareas) {
  // Contar tareas por estado
  const pendientes = tareas.filter((t) => t.estado === "Pendiente").length;
  const enProgreso = tareas.filter((t) => t.estado === "EnProgreso").length;
  const completadas = tareas.filter((t) => t.estado === "Completada").length;

  // Actualizar los contadores en el HTML
  // getElementById busca el elemento por su ID y cambia su texto
  document.getElementById("count-todas").textContent = tareas.length;
  document.getElementById("count-Pendiente").textContent = pendientes;
  document.getElementById("count-EnProgreso").textContent = enProgreso;
  document.getElementById("count-Completada").textContent = completadas;

  // Actualizar el contador del header
  taskCounter.textContent = `${tareas.length} tareas · ${completadas} completadas`;
}


// ══════════════════════════════════════════
// MOSTRAR TAREAS EN EL HTML
// Genera el HTML de cada tarea con animaciones
// ══════════════════════════════════════════
function mostrarTareas(tareas) {
  // Si no hay tareas, mostrar mensaje
  if (tareas.length === 0) {
    const busqueda = searchInput.value.trim();
    const mensaje = busqueda
      ? `No se encontraron tareas con "${busqueda}"`
      : "No hay tareas para mostrar";
    tareasLista.innerHTML = `<div class="tareas-vacia">${mensaje}</div>`;
    return;
  }

  // Generar el HTML de cada tarea
  tareasLista.innerHTML = tareas
    .map((tarea, index) => {
      const completadaClass = tarea.estado === "Completada" ? "completada" : "";

      // NUEVO — Formatear la fecha para mostrarla más legible
      const fecha = formatearFecha(tarea.fechaCreacion);

      // NUEVO — animation-delay escalonado para que cada card aparezca
      // un poquito después de la anterior (efecto cascada)
      const delay = index * 0.05; // 50ms entre cada una

      return `
        <div class="tarea-card prioridad-${tarea.prioridad} ${completadaClass}"
             style="animation-delay: ${delay}s;">
          <div class="tarea-info">
            <div class="tarea-header">
              <span class="tarea-titulo">${tarea.titulo}</span>
              <span class="badge badge-${tarea.prioridad}">${tarea.prioridad}</span>
            </div>
            ${tarea.descripcion ? `<p class="tarea-descripcion">${tarea.descripcion}</p>` : ""}
            <p class="tarea-fecha">📅 ${fecha}</p>
          </div>
          <div class="tarea-acciones">
            <span class="badge badge-${tarea.estado}">
              ${tarea.estado === "EnProgreso" ? "En progreso" : tarea.estado}
            </span>
            <button class="btn-accion" onclick="abrirModalEditar(${tarea.id})" title="Editar">✏️</button>
            <button class="btn-accion btn-eliminar" onclick="eliminarTarea(${tarea.id})" title="Eliminar">🗑️</button>
          </div>
        </div>
      `;
    })
    .join("");
}


// ══════════════════════════════════════════
// FORMATEAR FECHA (NUEVO)
// Convierte "2026-04-25T10:30:00" a "25 abr 2026"
// ══════════════════════════════════════════
function formatearFecha(fechaString) {
  const fecha = new Date(fechaString);

  // Opciones de formato para la fecha
  const opciones = { day: "numeric", month: "short", year: "numeric" };

  // toLocaleDateString convierte la fecha al formato del idioma indicado
  // "es-AR" = español de Argentina
  return fecha.toLocaleDateString("es-AR", opciones);
}


// ══════════════════════════════════════════
// FILTROS
// ══════════════════════════════════════════
function initFiltros() {
  const filtros = document.querySelectorAll(".filtro-btn");

  filtros.forEach((btn) => {
    btn.addEventListener("click", () => {
      filtros.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filtroActual = btn.dataset.filter;

      // MEJORADO — Usamos los datos en memoria en vez de ir a la API
      aplicarFiltrosYMostrar();
    });
  });
}


// ══════════════════════════════════════════
// MODAL — Abrir para crear nueva tarea
// ══════════════════════════════════════════
function abrirModalNueva() {
  modalTitulo.textContent = "Nueva tarea";
  inputId.value = "";
  inputTitulo.value = "";
  inputDescripcion.value = "";
  inputPrioridad.value = "Media";
  inputEstado.value = "Pendiente";
  modalOverlay.classList.add("visible");

  // NUEVO — Poner el foco en el campo título automáticamente
  // setTimeout porque el modal necesita un instante para aparecer
  setTimeout(() => inputTitulo.focus(), 100);
}


// ══════════════════════════════════════════
// MODAL — Abrir para editar una tarea existente
// ══════════════════════════════════════════
async function abrirModalEditar(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const tarea = await response.json();

    modalTitulo.textContent = "Editar tarea";
    inputId.value = tarea.id;
    inputTitulo.value = tarea.titulo;
    inputDescripcion.value = tarea.descripcion;
    inputPrioridad.value = tarea.prioridad;
    inputEstado.value = tarea.estado;
    modalOverlay.classList.add("visible");

    setTimeout(() => inputTitulo.focus(), 100);
  } catch (error) {
    console.error("Error al cargar tarea:", error);
    alert("Error al cargar la tarea");
  }
}


// ══════════════════════════════════════════
// MODAL — Cerrar
// ══════════════════════════════════════════
function cerrarModal() {
  modalOverlay.classList.remove("visible");
}


// ══════════════════════════════════════════
// GUARDAR TAREA (crear o actualizar)
// ══════════════════════════════════════════
async function guardarTarea() {
  const titulo = inputTitulo.value.trim();
  const descripcion = inputDescripcion.value.trim();
  const prioridad = inputPrioridad.value;
  const estado = inputEstado.value;
  const id = inputId.value;

  // Validar título
  if (!titulo) {
    alert("El título es obligatorio");
    inputTitulo.focus();
    return;
  }

  const tarea = {
    titulo: titulo,
    descripcion: descripcion,
    prioridad: prioridad,
    estado: estado,
  };

  try {
    // MEJORADO — Desactivar el botón mientras guarda para evitar doble clic
    btnGuardar.disabled = true;
    btnGuardar.textContent = "Guardando...";

    let response;

    if (id) {
      tarea.id = parseInt(id);
      response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tarea),
      });
    } else {
      response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tarea),
      });
    }

    if (response.ok) {
      cerrarModal();
      cargarTareas();
    } else {
      const error = await response.json();
      console.error("Error de la API:", error);
      alert("Error al guardar la tarea");
    }
  } catch (error) {
    console.error("Error de conexión:", error);
    alert("Error al conectar con la API");
  } finally {
    // NUEVO — Reactivar el botón siempre, haya error o no
    // finally se ejecuta después del try o del catch
    btnGuardar.disabled = false;
    btnGuardar.textContent = "Guardar tarea";
  }
}


// ══════════════════════════════════════════
// ELIMINAR TAREA
// ══════════════════════════════════════════
async function eliminarTarea(id) {
  if (!confirm("¿Estás seguro de que querés eliminar esta tarea?")) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      cargarTareas();
    } else {
      alert("Error al eliminar la tarea");
    }
  } catch (error) {
    console.error("Error de conexión:", error);
    alert("Error al conectar con la API");
  }
}