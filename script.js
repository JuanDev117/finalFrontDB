/* ═══════════════════════════════════════════════════════════
     MODELO DE DATOS — Simula las tablas de Oracle
     Cada arreglo representa una tabla relacional.
  ═══════════════════════════════════════════════════════════ */

  /**
   * BD_TERCEROS — Tabla de personas (estudiantes y docentes).
   * Llave primaria: TERC_ID
   * TERC_TIPO: 0 = Estudiante | 1 = Docente
   */
  let BD_TERCEROS = [
    // ── Estudiantes (TERC_TIPO = 0) ──────────────────────
    { TERC_ID: "2024-0001", TERC_NOMBRES: "Pepito",          TERC_APELLIDOS: "Pérez García",      TERC_TIPO: 0 },
    { TERC_ID: "2024-0002", TERC_NOMBRES: "María Fernanda",  TERC_APELLIDOS: "López Rondón",      TERC_TIPO: 0 },
    { TERC_ID: "2024-0003", TERC_NOMBRES: "Carlos Andrés",   TERC_APELLIDOS: "Martínez Suárez",   TERC_TIPO: 0 },
    { TERC_ID: "2024-0004", TERC_NOMBRES: "Laura Valentina", TERC_APELLIDOS: "Rodríguez Peña",    TERC_TIPO: 0 },
    { TERC_ID: "2024-0005", TERC_NOMBRES: "Santiago",        TERC_APELLIDOS: "Gómez Torres",      TERC_TIPO: 0 },
    { TERC_ID: "2024-0006", TERC_NOMBRES: "Isabella",        TERC_APELLIDOS: "Hernández Cano",    TERC_TIPO: 0 },
    { TERC_ID: "2024-0007", TERC_NOMBRES: "Sebastián",       TERC_APELLIDOS: "Díaz Moreno",       TERC_TIPO: 0 },
    { TERC_ID: "2024-0008", TERC_NOMBRES: "Valeria",         TERC_APELLIDOS: "Castro Jiménez",    TERC_TIPO: 0 },
    // ── Docentes (TERC_TIPO = 1) ──────────────────────────
    { TERC_ID: "DOC-0001",  TERC_NOMBRES: "Dr. Roberto",     TERC_APELLIDOS: "Álvarez Pinto",     TERC_TIPO: 1 },
    { TERC_ID: "DOC-0002",  TERC_NOMBRES: "Dra. Carmen",     TERC_APELLIDOS: "Vargas Rueda",      TERC_TIPO: 1 },
    { TERC_ID: "DOC-0003",  TERC_NOMBRES: "Mg. Jaime",       TERC_APELLIDOS: "Fuentes Ríos",      TERC_TIPO: 1 },
    { TERC_ID: "DOC-0004",  TERC_NOMBRES: "Dra. Lucía",      TERC_APELLIDOS: "Mendoza Arce",      TERC_TIPO: 1 },
    { TERC_ID: "DOC-0005",  TERC_NOMBRES: "Dr. Fernando",    TERC_APELLIDOS: "Castillo Vera",     TERC_TIPO: 1 },
    { TERC_ID: "DOC-0006",  TERC_NOMBRES: "Mg. Patricia",    TERC_APELLIDOS: "Nieto Lozano",      TERC_TIPO: 1 },
    { TERC_ID: "DOC-0007",  TERC_NOMBRES: "Dr. Andrés",      TERC_APELLIDOS: "Salcedo Mora",      TERC_TIPO: 1 },
  ];

  /**
   * BD_PROGRAMAS — Catálogo de programas académicos.
   * Llave primaria: PROG_ID
   */
  let BD_PROGRAMAS = [
    { PROG_ID: 25, PROG_NOMBRE: "Ingeniería de Sistemas" },
    { PROG_ID: 26, PROG_NOMBRE: "Administración de Empresas" },
    { PROG_ID: 27, PROG_NOMBRE: "Contaduría Pública" },
    { PROG_ID: 28, PROG_NOMBRE: "Derecho" },
    { PROG_ID: 29, PROG_NOMBRE: "Psicología" },
  ];

  /**
   * BD_PENSUMS — Planes de estudio.
   * Llave primaria: PENS_ID
   * Llave foránea:  PROG_ID → BD_PROGRAMAS
   */
  let BD_PENSUMS = [
    { PENS_ID: 1000, PROG_ID: 25, PENS_CODIGO: "INGE-202601" },
    { PENS_ID: 1001, PROG_ID: 25, PENS_CODIGO: "INGE-202501" },
    { PENS_ID: 1002, PROG_ID: 26, PENS_CODIGO: "ADMI-202601" },
    { PENS_ID: 1003, PROG_ID: 26, PENS_CODIGO: "ADMI-202401" },
    { PENS_ID: 1004, PROG_ID: 27, PENS_CODIGO: "CONT-202601" },
    { PENS_ID: 1005, PROG_ID: 28, PENS_CODIGO: "DERE-202601" },
    { PENS_ID: 1006, PROG_ID: 29, PENS_CODIGO: "PSIC-202601" },
  ];

  /**
   * BD_ASIGNATURAS — Catálogo de materias.
   * Llave primaria: ASIG_ID
   */
  let BD_ASIGNATURAS = [
    { ASIG_ID: 101, ASIG_ASIGNATURA: "Fundamentos de Programación" },
    { ASIG_ID: 102, ASIG_ASIGNATURA: "Cálculo Diferencial" },
    { ASIG_ID: 103, ASIG_ASIGNATURA: "Álgebra Lineal" },
    { ASIG_ID: 104, ASIG_ASIGNATURA: "Física I" },
    { ASIG_ID: 105, ASIG_ASIGNATURA: "Introducción a la Ingeniería" },
    { ASIG_ID: 106, ASIG_ASIGNATURA: "Estructuras de Datos" },
    { ASIG_ID: 107, ASIG_ASIGNATURA: "Base de Datos I" },
    { ASIG_ID: 108, ASIG_ASIGNATURA: "Base de Datos II" },
    { ASIG_ID: 109, ASIG_ASIGNATURA: "Comunicación Oral y Escrita" },
    { ASIG_ID: 201, ASIG_ASIGNATURA: "Fundamentos de Administración" },
    { ASIG_ID: 202, ASIG_ASIGNATURA: "Contabilidad General" },
    { ASIG_ID: 203, ASIG_ASIGNATURA: "Microeconomía" },
    { ASIG_ID: 204, ASIG_ASIGNATURA: "Matemáticas Empresariales" },
    { ASIG_ID: 205, ASIG_ASIGNATURA: "Gestión Organizacional" },
    { ASIG_ID: 301, ASIG_ASIGNATURA: "Contabilidad Básica" },
    { ASIG_ID: 302, ASIG_ASIGNATURA: "Costos I" },
    { ASIG_ID: 303, ASIG_ASIGNATURA: "Derecho Comercial" },
    { ASIG_ID: 401, ASIG_ASIGNATURA: "Introducción al Derecho" },
    { ASIG_ID: 402, ASIG_ASIGNATURA: "Derecho Civil General" },
    { ASIG_ID: 403, ASIG_ASIGNATURA: "Historia del Derecho" },
    { ASIG_ID: 501, ASIG_ASIGNATURA: "Introducción a la Psicología" },
    { ASIG_ID: 502, ASIG_ASIGNATURA: "Psicología del Desarrollo" },
    { ASIG_ID: 503, ASIG_ASIGNATURA: "Neurociencias Básicas" },
  ];

  /**
   * BD_DETALLE_PENSUMS — Vincula materias a un pensum por nivel.
   * Llaves foráneas: PENS_ID → BD_PENSUMS | ASIG_ID → BD_ASIGNATURAS
   * DETAPE_NIVEL: "1" (primer semestre), "2", "3"...
   */
  let BD_DETALLE_PENSUMS = [
    // Pensum 1000 — Ingeniería de Sistemas 202601
    { PENS_ID: 1000, ASIG_ID: 101, DETAPE_NIVEL: "1" },
    { PENS_ID: 1000, ASIG_ID: 102, DETAPE_NIVEL: "1" },
    { PENS_ID: 1000, ASIG_ID: 105, DETAPE_NIVEL: "1" },
    { PENS_ID: 1000, ASIG_ID: 109, DETAPE_NIVEL: "1" },
    { PENS_ID: 1000, ASIG_ID: 103, DETAPE_NIVEL: "2" },
    { PENS_ID: 1000, ASIG_ID: 104, DETAPE_NIVEL: "2" },
    { PENS_ID: 1000, ASIG_ID: 106, DETAPE_NIVEL: "2" },
    { PENS_ID: 1000, ASIG_ID: 107, DETAPE_NIVEL: "3" },
    { PENS_ID: 1000, ASIG_ID: 108, DETAPE_NIVEL: "3" },
    // Pensum 1001 — Ingeniería de Sistemas 202501
    { PENS_ID: 1001, ASIG_ID: 101, DETAPE_NIVEL: "1" },
    { PENS_ID: 1001, ASIG_ID: 102, DETAPE_NIVEL: "1" },
    { PENS_ID: 1001, ASIG_ID: 109, DETAPE_NIVEL: "1" },
    { PENS_ID: 1001, ASIG_ID: 103, DETAPE_NIVEL: "2" },
    { PENS_ID: 1001, ASIG_ID: 106, DETAPE_NIVEL: "2" },
    { PENS_ID: 1001, ASIG_ID: 107, DETAPE_NIVEL: "3" },
    // Pensum 1002 — Administración 202601
    { PENS_ID: 1002, ASIG_ID: 201, DETAPE_NIVEL: "1" },
    { PENS_ID: 1002, ASIG_ID: 202, DETAPE_NIVEL: "1" },
    { PENS_ID: 1002, ASIG_ID: 204, DETAPE_NIVEL: "1" },
    { PENS_ID: 1002, ASIG_ID: 109, DETAPE_NIVEL: "1" },
    { PENS_ID: 1002, ASIG_ID: 203, DETAPE_NIVEL: "2" },
    { PENS_ID: 1002, ASIG_ID: 205, DETAPE_NIVEL: "2" },
    // Pensum 1003 — Administración 202401
    { PENS_ID: 1003, ASIG_ID: 201, DETAPE_NIVEL: "1" },
    { PENS_ID: 1003, ASIG_ID: 202, DETAPE_NIVEL: "1" },
    { PENS_ID: 1003, ASIG_ID: 203, DETAPE_NIVEL: "2" },
    // Pensum 1004 — Contaduría 202601
    { PENS_ID: 1004, ASIG_ID: 301, DETAPE_NIVEL: "1" },
    { PENS_ID: 1004, ASIG_ID: 302, DETAPE_NIVEL: "1" },
    { PENS_ID: 1004, ASIG_ID: 109, DETAPE_NIVEL: "1" },
    { PENS_ID: 1004, ASIG_ID: 303, DETAPE_NIVEL: "2" },
    // Pensum 1005 — Derecho 202601
    { PENS_ID: 1005, ASIG_ID: 401, DETAPE_NIVEL: "1" },
    { PENS_ID: 1005, ASIG_ID: 403, DETAPE_NIVEL: "1" },
    { PENS_ID: 1005, ASIG_ID: 109, DETAPE_NIVEL: "1" },
    { PENS_ID: 1005, ASIG_ID: 402, DETAPE_NIVEL: "2" },
    // Pensum 1006 — Psicología 202601
    { PENS_ID: 1006, ASIG_ID: 501, DETAPE_NIVEL: "1" },
    { PENS_ID: 1006, ASIG_ID: 502, DETAPE_NIVEL: "1" },
    { PENS_ID: 1006, ASIG_ID: 109, DETAPE_NIVEL: "1" },
    { PENS_ID: 1006, ASIG_ID: 503, DETAPE_NIVEL: "2" },
  ];

  /**
   * BD_CURSOS — Instancias reales de materias con su docente asignado.
   * Llave primaria: CURS_ID
   * Llaves foráneas: ASIG_ID → BD_ASIGNATURAS | TERC_ID → BD_TERCEROS (docente)
   */
  let BD_CURSOS = [
    { CURS_ID: "CURS-2026-001", ASIG_ID: 101, TERC_ID: "DOC-0001" },
    { CURS_ID: "CURS-2026-002", ASIG_ID: 102, TERC_ID: "DOC-0002" },
    { CURS_ID: "CURS-2026-003", ASIG_ID: 103, TERC_ID: "DOC-0003" },
    { CURS_ID: "CURS-2026-004", ASIG_ID: 104, TERC_ID: "DOC-0004" },
    { CURS_ID: "CURS-2026-005", ASIG_ID: 105, TERC_ID: "DOC-0001" },
    { CURS_ID: "CURS-2026-006", ASIG_ID: 106, TERC_ID: "DOC-0005" },
    { CURS_ID: "CURS-2026-007", ASIG_ID: 107, TERC_ID: "DOC-0006" },
    { CURS_ID: "CURS-2026-008", ASIG_ID: 108, TERC_ID: "DOC-0007" },
    { CURS_ID: "CURS-2026-009", ASIG_ID: 109, TERC_ID: "DOC-0002" },
    { CURS_ID: "CURS-2026-010", ASIG_ID: 201, TERC_ID: "DOC-0003" },
    { CURS_ID: "CURS-2026-011", ASIG_ID: 202, TERC_ID: "DOC-0004" },
    { CURS_ID: "CURS-2026-012", ASIG_ID: 203, TERC_ID: "DOC-0005" },
    { CURS_ID: "CURS-2026-013", ASIG_ID: 204, TERC_ID: "DOC-0006" },
    { CURS_ID: "CURS-2026-014", ASIG_ID: 205, TERC_ID: "DOC-0007" },
    { CURS_ID: "CURS-2026-015", ASIG_ID: 301, TERC_ID: "DOC-0001" },
    { CURS_ID: "CURS-2026-016", ASIG_ID: 302, TERC_ID: "DOC-0003" },
    { CURS_ID: "CURS-2026-017", ASIG_ID: 303, TERC_ID: "DOC-0004" },
    { CURS_ID: "CURS-2026-018", ASIG_ID: 401, TERC_ID: "DOC-0005" },
    { CURS_ID: "CURS-2026-019", ASIG_ID: 402, TERC_ID: "DOC-0006" },
    { CURS_ID: "CURS-2026-020", ASIG_ID: 403, TERC_ID: "DOC-0007" },
    { CURS_ID: "CURS-2026-021", ASIG_ID: 501, TERC_ID: "DOC-0002" },
    { CURS_ID: "CURS-2026-022", ASIG_ID: 502, TERC_ID: "DOC-0003" },
    { CURS_ID: "CURS-2026-023", ASIG_ID: 503, TERC_ID: "DOC-0004" },
  ];

  /**
   * BD_TERC_PENSUMS — Registro de asignaciones alumno↔pensum.
   * (VACÍA al inicio — se llena con SP_ING_TERC_PENSUMS)
   * Llaves foráneas: TERC_ID → BD_TERCEROS | PENS_ID → BD_PENSUMS
   */
  let BD_TERC_PENSUMS = [];

  /**
   * BD_HISTORIAS — Historial académico del estudiante.
   * (VACÍA al inicio — se llena con el trigger TR_MAT_PRIMIPAROS)
   * Llaves foráneas: TERC_ID → BD_TERCEROS | CURS_ID → BD_CURSOS
   * HIST_NOTA: null mientras el período no haya terminado
   */
  let BD_HISTORIAS = [];

  /* ═══════════════════════════════════════════════════════════
     ESTADO DE LA APLICACIÓN
     Variables que mantienen la selección actual del usuario
  ═══════════════════════════════════════════════════════════ */
  let estado = {
    tercId:       null,   // TERC_ID del estudiante seleccionado
    tercNombre:   null,   // Nombre completo (para mostrar)
    progId:       null,   // PROG_ID seleccionado
    pensId:       null,   // PENS_ID seleccionado
    asignado:     false,  // ¿Ya se ejecutó SP_ING_TERC_PENSUMS?
    periodoActual: "202601",
  };

  /* ═══════════════════════════════════════════════════════════
     REFERENCIAS A ELEMENTOS DEL DOM
  ═══════════════════════════════════════════════════════════ */
  const inputBuscar       = document.getElementById("input-buscar");
  const btnBuscar         = document.getElementById("btn-buscar");
  const tbodyEstudiantes  = document.getElementById("tbody-estudiantes");
  const infoSeleccion     = document.getElementById("info-seleccion");
  const infoNombreSel     = document.getElementById("info-nombre-sel");
  const infoIdSel         = document.getElementById("info-id-sel");
  const selPrograma       = document.getElementById("sel-programa");
  const selPensum         = document.getElementById("sel-pensum");
  const btnAbrirAgregar   = document.getElementById("btn-abrir-agregar");
  const btnAsignar        = document.getElementById("btn-asignar");
  const btnExaminar       = document.getElementById("btn-examinar");
  const divNotificacion   = document.getElementById("notificacion");
  const contenedorAudit   = document.getElementById("contenedor-auditoria");
  const auditChips        = document.getElementById("audit-chips");
  const tbodyHistorial    = document.getElementById("tbody-historial");
  const auditTotalText    = document.getElementById("audit-total-text");
  const modalTercero      = document.getElementById("modal-tercero");
  const btnCerrarModal    = document.getElementById("btn-cerrar-modal");
  const btnCancelarEdicion = document.getElementById("btn-cancelar-edicion");
  const btnGuardarTercero = document.getElementById("btn-guardar-tercero");
  const editTercId        = document.getElementById("edit-terc-id");
  const editTipoDoc       = document.getElementById("edit-tipo-doc");
  const editNroDoc        = document.getElementById("edit-nro-doc");
  const editGenero        = document.getElementById("edit-genero");

  /* ═══════════════════════════════════════════════════════════
     FUNCIONES DE UTILIDAD — Consultas a las "tablas" BD_*
  ═══════════════════════════════════════════════════════════ */

  function getApiUrl(path) {
    const backendPort = 3001;

    if (window.location.protocol === "file:") {
      // Si el archivo se abre localmente por doble clic, redirige al puerto del backend
      return `http://localhost:${backendPort}${path}`;
    }

    // Si la app se está sirviendo en localhost con un puerto distinto del backend,
    // apuntamos explícitamente al backend en 3001.
    if (window.location.hostname === "localhost" && window.location.port && window.location.port !== String(backendPort)) {
      return `http://localhost:${backendPort}${path}`;
    }

    return path;
  }

  async function cargarDatosDesdeApi() {
    try {
      const response = await fetch(getApiUrl("/api/bootstrap"));
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      BD_TERCEROS = Array.isArray(data.terceros) ? data.terceros : BD_TERCEROS;
      BD_PROGRAMAS = Array.isArray(data.programas) ? data.programas : BD_PROGRAMAS;
      BD_PENSUMS = Array.isArray(data.pensums) ? data.pensums : BD_PENSUMS;
      BD_ASIGNATURAS = Array.isArray(data.asignaturas) ? data.asignaturas : BD_ASIGNATURAS;
      BD_DETALLE_PENSUMS = Array.isArray(data.detallePensums) ? data.detallePensums : BD_DETALLE_PENSUMS;
      BD_CURSOS = Array.isArray(data.cursos) ? data.cursos : BD_CURSOS;
      BD_TERC_PENSUMS = Array.isArray(data.tercPensums) ? data.tercPensums : BD_TERC_PENSUMS;
      BD_HISTORIAS = Array.isArray(data.historias) ? data.historias : BD_HISTORIAS;

      console.log("[DB] Datos cargados desde Oracle.");
    } catch (error) {
      console.warn("[DB] No se pudo cargar desde /api/bootstrap. Se usan datos simulados.", error);
    }
  }

  /** Busca un registro en BD_TERCEROS por su TERC_ID */
  function getTercero(tercId) {
    return BD_TERCEROS.find(t => String(t.TERC_ID) === String(tercId)) || null;
  }

  /** Busca un programa en BD_PROGRAMAS por su PROG_ID */
  function getPrograma(progId) {
    return BD_PROGRAMAS.find(p => p.PROG_ID === progId) || null;
  }

  /** Busca un pensum en BD_PENSUMS por su PENS_ID */
  function getPensum(pensId) {
    return BD_PENSUMS.find(p => p.PENS_ID === pensId) || null;
  }

  /** Busca una asignatura en BD_ASIGNATURAS por su ASIG_ID */
  function getAsignatura(asigId) {
    return BD_ASIGNATURAS.find(a => a.ASIG_ID === asigId) || null;
  }

  /** Busca un curso en BD_CURSOS por su ASIG_ID (primer match) */
  function getCursoPorAsig(asigId) {
    return BD_CURSOS.find(c => c.ASIG_ID === asigId) || null;
  }

  /** Busca un curso en BD_CURSOS por su CURS_ID */
  function getCurso(cursId) {
    return BD_CURSOS.find(c => c.CURS_ID === cursId) || null;
  }

  function esEstudiante(tercero) {
    const tipo = String(tercero.TERC_TIPO || "").trim().toLowerCase();
    return tipo === "0" || tipo === "estudiante";
  }

  function abrirModalTercero(tercero) {
    editTercId.value = tercero.TERC_ID;
    editTipoDoc.value = tercero.TERC_TIPO_DOC || "";
    editNroDoc.value = tercero.TERC_NRO_DOC || "";
    editGenero.value = tercero.TERC_GENERO || "";
    modalTercero.classList.add("open");
    modalTercero.setAttribute("aria-hidden", "false");
    editTipoDoc.focus();
  }

  function cerrarModalTercero() {
    modalTercero.classList.remove("open");
    modalTercero.setAttribute("aria-hidden", "true");
  }

  /* =========================================================================
     [PROCEDIMIENTO ALMACENADO] SP_ACT_TERCEROS
     Esta función de abajo realiza la petición PUT para actualizar a un tercero.
     El backend recibe el ID, tipoDoc, nroDoc y genero y llama a:
     BEGIN SP_ACT_TERCEROS(:codigo, :tipoDoc, :nroDoc, :genero); END;
     ========================================================================= */
  async function guardarTerceroEditado() {
    const tercId = editTercId.value;
    // PASO 1 [SP_ACT_TERCEROS]: Extraer los valores que se pasarán al procedimiento almacenado
    const payload = {
      tipoDoc: editTipoDoc.value.trim(), // Mapea a parámetro TIPO_DOC (CC, TI, etc.)
      nroDoc: editNroDoc.value.trim(),   // Mapea a parámetro NRO_DOC
      genero: editGenero.value.trim(),   // Mapea a parámetro GENERO (M, F, O)
    };

    if (!payload.tipoDoc || !payload.nroDoc || !payload.genero) {
      mostrarNotificacion("Debes completar tipo de documento, número de documento y género.", "error");
      return;
    }

    btnGuardarTercero.disabled = true;
    try {
      // PASO 2 [SP_ACT_TERCEROS]: Realizar petición PUT que ejecuta la llamada en Oracle
      const response = await fetch(getApiUrl(`/api/terceros/${encodeURIComponent(tercId)}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "No se pudo editar el tercero.");

      const tercero = getTercero(Number(tercId)) || getTercero(tercId);
      if (tercero) {
        tercero.TERC_TIPO_DOC = payload.tipoDoc;
        tercero.TERC_NRO_DOC = payload.nroDoc;
        tercero.TERC_GENERO = payload.genero;
      }

      cerrarModalTercero();
      renderTablaEstudiantes(inputBuscar.value);
      mostrarNotificacion("Tercero actualizado con SP_ACT_TERCEROS correctamente.", "success");
    } catch (error) {
      mostrarNotificacion(`No se pudo editar el tercero: ${error.message}`, "error");
    } finally {
      btnGuardarTercero.disabled = false;
    }
  }

  /* =========================================================================
     [PROCEDIMIENTO ALMACENADO] SP_ELI_TERCEROS
     Esta función de abajo realiza la petición DELETE para eliminar un tercero.
     El backend recibe el ID (codigo) del tercero y ejecuta en Oracle:
     BEGIN SP_ELI_TERCEROS(:codigo); END;
     ========================================================================= */
  async function borrarTercero(tercero) {
    const confirmado = confirm(`¿Eliminar el tercero ${tercero.TERC_NOMBRES} ${tercero.TERC_APELLIDOS}?`);
    if (!confirmado) return;

    try {
      // PASO 1 [SP_ELI_TERCEROS]: Llamar a la API DELETE para invocar el procedimiento en Oracle
      const response = await fetch(getApiUrl(`/api/terceros/${encodeURIComponent(tercero.TERC_ID)}`), {
        method: "DELETE",
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "No se pudo borrar el tercero.");

      BD_TERCEROS = BD_TERCEROS.filter(t => String(t.TERC_ID) !== String(tercero.TERC_ID));
      if (String(estado.tercId) === String(tercero.TERC_ID)) {
        estado.tercId = null;
        estado.tercNombre = null;
        infoSeleccion.style.display = "none";
        btnExaminar.disabled = true;
        contenedorAudit.style.display = "none";
      }

      renderTablaEstudiantes(inputBuscar.value);
      mostrarNotificacion("Tercero eliminado con SP_ELI_TERCEROS correctamente.", "success");
    } catch (error) {
      mostrarNotificacion(`No se pudo borrar el tercero: ${error.message}`, "error");
    }
  }

  /* ═══════════════════════════════════════════════════════════
     SECCIÓN 1 — RENDERIZADO DE LA TABLA DE ESTUDIANTES
     Consulta BD_TERCEROS filtrando TERC_TIPO === 0
  ═══════════════════════════════════════════════════════════ */

  /**
   * renderTablaEstudiantes(query)
   * Filtra BD_TERCEROS por tipo=0 y opcionalmente por el término de búsqueda.
   * Crea los nodos <tr> y <td> usando createElement para cada estudiante.
   * @param {string} query - Texto para filtrar (puede estar vacío)
   */
  function renderTablaEstudiantes(query = "") {
    // Limpiar el tbody antes de re-renderizar
    tbodyEstudiantes.innerHTML = "";

    // CONSULTA: filtrar BD_TERCEROS → solo estudiantes (TERC_TIPO === 0)
    const soloEstudiantes = BD_TERCEROS.filter(esEstudiante);

    // Aplicar búsqueda por ID, nombre o apellido
    const q = query.trim().toLowerCase();
    const resultados = q
      ? soloEstudiantes.filter(t =>
          String(t.TERC_ID).toLowerCase().includes(q) ||
          String(t.TERC_NOMBRES).toLowerCase().includes(q) ||
          String(t.TERC_APELLIDOS).toLowerCase().includes(q) ||
          String(t.TERC_NRO_DOC || "").toLowerCase().includes(q)
        )
      : soloEstudiantes;

    if (resultados.length === 0) {
      // Fila vacía si no hay resultados
      const trVacio = document.createElement("tr");
      trVacio.className = "empty-row";
      trVacio.innerHTML = `<td colspan="8">No se encontraron estudiantes.</td>`;
      tbodyEstudiantes.appendChild(trVacio);
      return;
    }

    // Crear una fila <tr> por cada estudiante encontrado
    resultados.forEach(tercero => {
      const tr = document.createElement("tr");
      // Restaurar selección visual si este estudiante ya estaba seleccionado
      if (estado.tercId === tercero.TERC_ID) {
        tr.classList.add("selected");
      }

      // Celda: TERC_ID
      const tdId = document.createElement("td");
      tdId.className = "col-id";
      tdId.textContent = tercero.TERC_ID;

      const tdTipoDoc = document.createElement("td");
      tdTipoDoc.textContent = tercero.TERC_TIPO_DOC || "—";

      const tdNroDoc = document.createElement("td");
      tdNroDoc.textContent = tercero.TERC_NRO_DOC || "—";

      // Celda: Nombres
      const tdNombres = document.createElement("td");
      tdNombres.textContent = tercero.TERC_NOMBRES;

      // Celda: Apellidos
      const tdApellidos = document.createElement("td");
      tdApellidos.textContent = tercero.TERC_APELLIDOS;

      const tdGenero = document.createElement("td");
      tdGenero.textContent = tercero.TERC_GENERO || "—";

      // Celda: Badge de rol — solo se muestran estudiantes, siempre "Estudiante"
      const tdRol = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "badge badge-green";
      badge.textContent = "Estudiante";
      tdRol.appendChild(badge);

      const tdAcciones = document.createElement("td");
      const acciones = document.createElement("div");
      acciones.className = "inline-actions";

      const btnEditar = document.createElement("button");
      btnEditar.type = "button";
      btnEditar.className = "btn-mini";
      btnEditar.textContent = "Editar";
      btnEditar.addEventListener("click", (event) => {
        event.stopPropagation();
        abrirModalTercero(tercero);
      });

      const btnBorrar = document.createElement("button");
      btnBorrar.type = "button";
      btnBorrar.className = "btn-mini danger";
      btnBorrar.textContent = "Borrar";
      btnBorrar.addEventListener("click", (event) => {
        event.stopPropagation();
        borrarTercero(tercero);
      });

      acciones.appendChild(btnEditar);
      acciones.appendChild(btnBorrar);
      tdAcciones.appendChild(acciones);

      tr.appendChild(tdId);
      tr.appendChild(tdTipoDoc);
      tr.appendChild(tdNroDoc);
      tr.appendChild(tdNombres);
      tr.appendChild(tdApellidos);
      tr.appendChild(tdGenero);
      tr.appendChild(tdRol);
      tr.appendChild(tdAcciones);

      // EVENTO: clic en fila → seleccionar estudiante
      tr.addEventListener("click", () => seleccionarEstudiante(tercero, tr));

      tbodyEstudiantes.appendChild(tr);
    });
  }

  /**
   * seleccionarEstudiante(tercero, trClickeado)
   * Guarda el TERC_ID en estado, actualiza la clase CSS de selección
   * y muestra el strip de confirmación.
   */
  function seleccionarEstudiante(tercero, trClickeado) {
    // Quitar clase 'selected' de cualquier fila previa
    tbodyEstudiantes.querySelectorAll("tr.selected").forEach(tr => {
      tr.classList.remove("selected");
    });

    // Aplicar clase 'selected' a la fila clickeada
    trClickeado.classList.add("selected");

    // Guardar estado
    estado.tercId     = tercero.TERC_ID;
    estado.tercNombre = `${tercero.TERC_NOMBRES} ${tercero.TERC_APELLIDOS}`;
    estado.asignado   = false;

    // Actualizar strip de información
    infoNombreSel.textContent = estado.tercNombre;
    infoIdSel.textContent     = estado.tercId;
    infoSeleccion.style.display = "block";

    // Reiniciar secciones posteriores si se cambia el estudiante
    ocultarNotificacion();
    btnExaminar.disabled = true;
    contenedorAudit.style.display = "none";
  }

  /* ═══════════════════════════════════════════════════════════
     SECCIÓN 2 — CARGA DE SELECTORES (BD_PROGRAMAS y BD_PENSUMS)
  ═══════════════════════════════════════════════════════════ */

  /**
   * cargarSelectProgramas()
   * Consulta BD_PROGRAMAS y crea dinámicamente cada <option>.
   */
  function cargarSelectProgramas() {
    selPrograma.innerHTML = `<option value="">â€” Selecciona un programa â€”</option>`;

    // Recorrer BD_PROGRAMAS y crear una <option> por programa
    BD_PROGRAMAS.forEach(prog => {
      const option = document.createElement("option");
      option.value       = prog.PROG_ID;
      option.textContent = `${prog.PROG_NOMBRE}  (ID: ${prog.PROG_ID})`;
      selPrograma.appendChild(option);
    });
  }

  /**
   * cargarSelectPensums(progId)
   * Filtra BD_PENSUMS por PROG_ID y rellena el select de pensums.
   * @param {number} progId - PROG_ID del programa seleccionado
   */
  function cargarSelectPensums(progId) {
    // Limpiar opciones anteriores del select de pensum
    selPensum.innerHTML = `<option value="">— Selecciona un pensum —</option>`;

    // CONSULTA: filtrar BD_PENSUMS donde PROG_ID coincida con el seleccionado
    const pensumsFiltrados = BD_PENSUMS.filter(p => p.PROG_ID === progId);

    pensumsFiltrados.forEach(pens => {
      const option = document.createElement("option");
      option.value       = pens.PENS_ID;
      option.textContent = `${pens.PENS_CODIGO}  (ID: ${pens.PENS_ID})`;
      selPensum.appendChild(option);
    });

    // Habilitar el select de pensum
    selPensum.disabled = false;
  }

  /* ═══════════════════════════════════════════════════════════
     SECCIÓN 3 — SP_ING_TERC_PENSUMS + TRIGGER TR_MAT_PRIMIPAROS
  ═══════════════════════════════════════════════════════════ */

  /* =========================================================================
     [PROCEDIMIENTO ALMACENADO] SP_ING_TERC_PENSUMS (Gatilla TR_MAT_PRIMIPAROS)
     Esta función realiza una petición POST /api/matricula para registrar la 
     asignación del estudiante al pensum. El backend ejecuta en la base de datos:
     BEGIN SP_ING_TERC_PENSUMS(:tercId, :pensId); END;
     
     Esto activa automáticamente el disparador TR_MAT_PRIMIPAROS en Oracle,
     el cual inserta de forma instantánea las asignaturas correspondientes 
     al Nivel 1 en la tabla de HISTORIAS.
     ========================================================================= */
  /**
   * ejecutarSP_ING_TERC_PENSUMS()
   * Ejecuta el procedimiento almacenado real SP_ING_TERC_PENSUMS
   * en la base de datos a través de la API, el cual gatilla el Trigger.
   */
  async function ejecutarSP_ING_TERC_PENSUMS() {
    const tercId = Number(estado.tercId);
    const pensId = parseInt(selPensum.value);

    // ── Validación: estudiante y pensum seleccionados ────────
    if (!tercId) {
      mostrarNotificacion("⚠️ Debes seleccionar un estudiante antes de asignar.", "error");
      return;
    }
    if (!pensId || isNaN(pensId)) {
      mostrarNotificacion("⚠️ Debes seleccionar un programa y un pensum.", "error");
      return;
    }

    // Guardar estado del pensum y programa
    estado.pensId = pensId;
    estado.progId = parseInt(selPrograma.value);

    btnAsignar.disabled = true;
    try {
      // PASO 1 [SP_ING_TERC_PENSUMS]: Enviar los IDs numéricos al endpoint /api/matricula para ejecutar el SP en Oracle
      const response = await fetch(getApiUrl("/api/matricula"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tercId, pensId }), // Se pasa el ID de estudiante y el ID de pensum
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Error al matricular el estudiante en Oracle.");

      // Cargar datos reales actualizados desde la base de datos
      await cargarDatosDesdeApi();

      // ── Actualizar estado y UI ───────────────────────────────
      estado.asignado = true;
      btnExaminar.disabled = false;

      // Obtener el número de materias de nivel 1 matriculadas para este estudiante
      const materiasNivel1 = BD_HISTORIAS.filter(h => String(h.TERC_ID) === String(tercId));

      const prog = getPrograma(estado.progId);
      mostrarNotificacion(
        `✅ Matrícula procesada — SP_ING_TERC_PENSUMS ejecutado en Oracle correctamente.<br>
         <small style="font-weight:400;">
           Estudiante: <strong>${estado.tercNombre}</strong> &nbsp;|&nbsp;
           Programa: <strong>${prog ? prog.PROG_NOMBRE : "—"}</strong> &nbsp;|&nbsp;
           Materias matriculadas (Nivel 1 vía Trigger TR_MAT_PRIMIPAROS): <strong>${materiasNivel1.length}</strong>
         </small>`,
        "success"
      );
    } catch (error) {
      mostrarNotificacion(`⚠️ Error ejecutando SP_ING_TERC_PENSUMS: ${error.message}`, "error");
    } finally {
      btnAsignar.disabled = false;
    }
  }

  /* ═══════════════════════════════════════════════════════════
     SECCIÓN 4 — MÓDULO DE AUDITORÍA
     Consulta BD_HISTORIAS filtrando por TERC_ID
  ═══════════════════════════════════════════════════════════ */

  /**
   * examinarRegistro()
   * Muestra el historial del estudiante consultando BD_HISTORIAS.
   * Realiza joins simulados con BD_CURSOS, BD_ASIGNATURAS y BD_DETALLE_PENSUMS.
   */
  function examinarRegistro() {
    // Mostrar contenedor de auditoría (display: none → block)
    contenedorAudit.style.display = "block";

    const prog   = getPrograma(estado.progId);
    const pensum = getPensum(estado.pensId);

    // ── Renderizar chips de información del alumno ──────────
    auditChips.innerHTML = `
      <div class="audit-chip">🎓 Estudiante: <span>${estado.tercNombre}</span></div>
      <div class="audit-chip">📋 ID: <span>${estado.tercId}</span></div>
      <div class="audit-chip">🏛️ Programa: <span>${prog ? prog.PROG_NOMBRE : "—"}</span></div>
      <div class="audit-chip">📚 Pensum: <span>${pensum ? pensum.PENS_CODIGO : "—"}</span></div>
      <div class="audit-chip">📅 Período: <span>${estado.periodoActual}</span></div>
    `;

    // ── Limpiar tabla de historial ───────────────────────────
    tbodyHistorial.innerHTML = "";

    // CONSULTA: filtrar BD_HISTORIAS por TERC_ID del estudiante actual (comparación tipo-segura)
    const historialEstudiante = BD_HISTORIAS.filter(h => String(h.TERC_ID) === String(estado.tercId));
    console.log(`[AUDITORÍA] Registros en BD_HISTORIAS para ${estado.tercId}:`, historialEstudiante.length);

    if (historialEstudiante.length === 0) {
      const trVacio = document.createElement("tr");
      trVacio.className = "empty-row";
      trVacio.innerHTML = `<td colspan="6">No hay registros en el historial académico.</td>`;
      tbodyHistorial.appendChild(trVacio);
      return;
    }

    // Recorrer BD_HISTORIAS y hacer los "joins" con BD_CURSOS, BD_ASIGNATURAS, BD_DETALLE_PENSUMS
    historialEstudiante.forEach((historia, idx) => {
      // JOIN con BD_CURSOS → obtener datos del curso
      const curso = getCurso(historia.CURS_ID);
      if (!curso) return;

      // JOIN con BD_ASIGNATURAS → obtener nombre de la materia
      const asignatura = getAsignatura(curso.ASIG_ID);

      // JOIN con BD_TERCEROS → obtener nombre del docente
      const docente = getTercero(curso.TERC_ID);

      // JOIN con BD_DETALLE_PENSUMS → obtener nivel de la materia
      const detalle = BD_DETALLE_PENSUMS.find(
        dp => dp.PENS_ID === estado.pensId && dp.ASIG_ID === curso.ASIG_ID
      );

      const tr = document.createElement("tr");

      // Celda #
      const tdNum = document.createElement("td");
      tdNum.textContent = idx + 1;
      tdNum.style.color = "var(--clr-text-3)";
      tdNum.style.fontSize = "12px";

      // Celda CURS_ID
      const tdCurs = document.createElement("td");
      tdCurs.className = "col-id";
      tdCurs.textContent = historia.CURS_ID;

      // Celda Asignatura
      const tdAsig = document.createElement("td");
      tdAsig.textContent = asignatura ? asignatura.ASIG_ASIGNATURA : "—";

      // Celda Nivel
      const tdNivel = document.createElement("td");
      const badgeNivel = document.createElement("span");
      badgeNivel.className = "badge badge-blue";
      badgeNivel.textContent = `Nivel ${detalle ? detalle.DETAPE_NIVEL : "—"}`;
      tdNivel.appendChild(badgeNivel);

      // Celda Docente
      const tdDocente = document.createElement("td");
      tdDocente.style.fontSize = "12px";
      tdDocente.style.color = "var(--clr-text-2)";
      tdDocente.textContent = docente
        ? `${docente.TERC_NOMBRES} ${docente.TERC_APELLIDOS}`
        : "—";

      // Celda HIST_NOTA — renderiza 'null' en cursiva y gris (estudiante primíparo)
      const tdNota = document.createElement("td");
      const spanNull = document.createElement("span");
      spanNull.className = "nota-null";
      spanNull.textContent = "null";
      tdNota.appendChild(spanNull);

      tr.appendChild(tdNum);
      tr.appendChild(tdCurs);
      tr.appendChild(tdAsig);
      tr.appendChild(tdNivel);
      tr.appendChild(tdDocente);
      tr.appendChild(tdNota);

      tbodyHistorial.appendChild(tr);
    });

    // Actualizar contador de materias
    auditTotalText.innerHTML = `Total de materias matriculadas (Nivel 1): <strong>${historialEstudiante.length}</strong>`;
  }

  /* ═══════════════════════════════════════════════════════════
     HELPERS DE NOTIFICACIÓN
  ═══════════════════════════════════════════════════════════ */
  function mostrarNotificacion(mensaje, tipo = "success") {
    divNotificacion.innerHTML   = mensaje;
    divNotificacion.className   = tipo === "error" ? "error" : "";
    divNotificacion.style.display = "block";
    // Scroll suave hacia la notificación
    divNotificacion.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function ocultarNotificacion() {
    divNotificacion.style.display = "none";
    divNotificacion.innerHTML     = "";
  }

  /* ═══════════════════════════════════════════════════════════
     INICIALIZACIÓN — Al cargar la página (DOMContentLoaded)
  ═══════════════════════════════════════════════════════════ */
  document.addEventListener("DOMContentLoaded", async () => {

    // 0. Intentar cargar datos reales desde el backend conectado a Oracle.
    await cargarDatosDesdeApi();

    // 1. Renderizar tabla de estudiantes (filtra TERC_TIPO === 0)
    renderTablaEstudiantes();

    // 2. Cargar select de programas desde BD_PROGRAMAS
    cargarSelectProgramas();

    // ── EVENTOS ─────────────────────────────────────────────

    // Botón "Buscar" → re-renderiza tabla con el filtro de texto
    btnBuscar.addEventListener("click", () => {
      renderTablaEstudiantes(inputBuscar.value);
    });

    // Enter en el campo de búsqueda también lanza la búsqueda
    inputBuscar.addEventListener("keydown", (e) => {
      if (e.key === "Enter") renderTablaEstudiantes(inputBuscar.value);
    });

    // Filtro en tiempo real mientras se escribe
    inputBuscar.addEventListener("input", () => {
      renderTablaEstudiantes(inputBuscar.value);
    });

    // Select de Programa → habilitar y rellenar select de Pensum
    selPrograma.addEventListener("change", () => {
      const progId = parseInt(selPrograma.value);
      estado.progId = progId || null;
      estado.pensId = null;
      estado.asignado = false;
      btnExaminar.disabled = true;
      contenedorAudit.style.display = "none";
      ocultarNotificacion();

      if (progId) {
        // Cargar pensums filtrados por PROG_ID desde BD_PENSUMS
        cargarSelectPensums(progId);
      } else {
        // Resetear select de pensum
        selPensum.innerHTML = `<option value="">— Primero elige un programa —</option>`;
        selPensum.disabled  = true;
      }
    });

    // Select de Pensum → guardar estado
    selPensum.addEventListener("change", () => {
      estado.pensId   = parseInt(selPensum.value) || null;
      estado.asignado = false;
      btnExaminar.disabled = true;
      contenedorAudit.style.display = "none";
      ocultarNotificacion();
    });

    // Botón "Asignar Pensums" → ejecutar SP_ING_TERC_PENSUMS
    btnAsignar.addEventListener("click", () => {
      ejecutarSP_ING_TERC_PENSUMS();
    });

    // Botón "Examinar Registro" → mostrar módulo de auditoría
    btnExaminar.addEventListener("click", () => {
      examinarRegistro();
      // Scroll suave al módulo de auditoría
      contenedorAudit.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    btnGuardarTercero.addEventListener("click", guardarTerceroEditado);
    btnCerrarModal.addEventListener("click", cerrarModalTercero);
    btnCancelarEdicion.addEventListener("click", cerrarModalTercero);

    // Controlar visibilidad del formulario de registro
    btnAbrirAgregar.addEventListener("click", () => {
      const wrapper = document.getElementById("wrapper-form-agregar");
      const isHidden = wrapper.style.display === "none";
      wrapper.style.display = isHidden ? "block" : "none";
      if (isHidden) wrapper.scrollIntoView({ behavior: "smooth" });
    });

    modalTercero.addEventListener("click", (event) => {
      if (event.target === modalTercero) cerrarModalTercero();
    });

    /* =========================================================================
       [PROCEDIMIENTO ALMACENADO] SP_ING_TERCEROS
       Esta sección de abajo captura el submit del formulario inline.
       Verifica que todas las columnas de la tabla TERCEROS estén completas.
       Envía los 9 parámetros requeridos a la API POST /api/terceros, que ejecuta:
       BEGIN SP_ING_TERCEROS(:tipoDoc, :nroDoc, :genero, :nombres, :apellidos, :direc, :correo, :movil, :tipo); END;
       ========================================================================= */
    // Formulario Inline para agregar un Tercero en Oracle con validación de todas las columnas
    const formAgregarTerceroInline = document.getElementById("form-agregar-tercero-inline");
    const addInlineNombres = document.getElementById("add-inline-nombres");
    const addInlineApellidos = document.getElementById("add-inline-apellidos");
    const addInlineTipoDoc = document.getElementById("add-inline-tipo-doc");
    const addInlineNroDoc = document.getElementById("add-inline-nro-doc");
    const addInlineGenero = document.getElementById("add-inline-genero");
    const addInlineTipo = document.getElementById("add-inline-tipo");
    const addInlineDirec = document.getElementById("add-inline-direc");
    const addInlineCorreo = document.getElementById("add-inline-correo");
    const addInlineMovil = document.getElementById("add-inline-movil");
    const btnGuardarInline = document.getElementById("btn-guardar-inline");

    formAgregarTerceroInline.addEventListener("submit", async (e) => {
      e.preventDefault();

      // PASO 1 [SP_ING_TERCEROS]: Recopilar las 9 columnas obligatorias correspondientes al esquema de la tabla TERCEROS en Oracle
      const payload = {
        tipoDoc: addInlineTipoDoc.value.trim(),     // Columna TERC_TIPO_DOC
        nroDoc: addInlineNroDoc.value.trim(),       // Columna TERC_NRO_DOC
        genero: addInlineGenero.value.trim(),       // Columna TERC_GENERO
        nombres: addInlineNombres.value.trim(),     // Columna TERC_NOMBRES
        apellidos: addInlineApellidos.value.trim(),   // Columna TERC_APELLIDOS
        direc: addInlineDirec.value.trim(),         // Columna TERC_DIREC
        correo: addInlineCorreo.value.trim(),       // Columna TERC_CORREO
        movil: addInlineMovil.value.trim(),         // Columna TERC_MOVIL
        tipo: addInlineTipo.value.trim()            // Columna TERC_TIPO
      };

      // Validación estricta de que TODAS las columnas de TERCEROS estén rellenas
      if (!payload.tipoDoc || !payload.nroDoc || !payload.genero || !payload.nombres || 
          !payload.apellidos || !payload.direc || !payload.correo || !payload.movil || !payload.tipo) {
        mostrarNotificacion("⚠️ Error: ¡Debes llenar obligatoriamente todas las columnas de la tabla terceros!", "error");
        return;
      }

      btnGuardarInline.disabled = true;
      btnGuardarInline.textContent = "⏳ Registrando en Oracle...";
      try {
        // PASO 2 [SP_ING_TERCEROS]: Enviar la petición POST con los 9 datos que espera el procedimiento PL/SQL
        const response = await fetch(getApiUrl("/api/terceros"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || "Error al invocar el procedimiento SP_ING_TERCEROS.");

        mostrarNotificacion(`✅ Tercero <strong>${payload.nombres} ${payload.apellidos}</strong> registrado con SP_ING_TERCEROS en Oracle con éxito.`, "success");
        
        // Limpiar formulario completo
        formAgregarTerceroInline.reset();

        // Recargar datos y volver a renderizar
        await cargarDatosDesdeApi();
        renderTablaEstudiantes(inputBuscar.value);
      } catch (error) {
        mostrarNotificacion(`❌ No se pudo guardar en la base de datos: ${error.message}`, "error");
      } finally {
        btnGuardarInline.disabled = false;
        btnGuardarInline.textContent = "💾 Registrar Tercero en Oracle (SP_ING_TERCEROS)";
      }
    });
  });
