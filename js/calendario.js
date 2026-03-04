document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  var user = SEA.init();

  /* ══════════════════════════════════════════
     EVENTOS DEL CALENDARIO ACADÉMICO 2026-1
  ══════════════════════════════════════════ */
  var eventos = [
    /* ── ENERO ── */
    { fecha: "2026-01-13", titulo: "Inicio de clases", desc: "Inicio oficial del período académico 2026-1. Todas las facultades.", cat: "academico", icon: "🎓" },
    { fecha: "2026-01-13", titulo: "Apertura matrículas extemporáneas", desc: "Último plazo para realizar matrícula académica con recargo.", cat: "financiero", icon: "💳" },
    { fecha: "2026-01-20", titulo: "Cierre matrículas extemporáneas", desc: "Fecha límite para inscripción extemporánea.", cat: "financiero", icon: "💳" },
    { fecha: "2026-01-27", titulo: "Último día ajuste de horario", desc: "Fecha límite para solicitar cambios de grupo o cancelación de materias sin penalización.", cat: "academico", icon: "📋" },

    /* ── FEBRERO ── */
    { fecha: "2026-02-02", titulo: "Inicio primer corte", desc: "Comienza el primer período de evaluaciones parciales.", cat: "parcial", icon: "📝" },
    { fecha: "2026-02-09", titulo: "Entrega proyecto ISW-210", desc: "Entrega del primer avance del Proyecto Integrador de Ingeniería de Software II.", cat: "entrega", icon: "📤" },
    { fecha: "2026-02-14", titulo: "Día del Amor y la Amistad", desc: "Actividades culturales de Bienestar Universitario.", cat: "institucional", icon: "❤️" },
    { fecha: "2026-02-16", titulo: "Parcial Estructuras de Datos", desc: "Primer parcial ED-220. Aula A-203, 8:00 a.m.", cat: "parcial", icon: "📝" },
    { fecha: "2026-02-17", titulo: "Parcial Bases de Datos II", desc: "Primer parcial BD-230. Lab-1, 9:00 a.m.", cat: "parcial", icon: "📝" },
    { fecha: "2026-02-20", titulo: "Parcial Ingeniería de Software II", desc: "Primer parcial ISW-210. Aula B-102, 10:00 a.m.", cat: "parcial", icon: "📝" },
    { fecha: "2026-02-23", titulo: "Fin primer corte", desc: "Fecha límite para registro de notas del primer corte.", cat: "academico", icon: "🎓" },
    { fecha: "2026-02-25", titulo: "Publicación notas primer corte", desc: "Las notas del primer corte estarán disponibles en el portal.", cat: "academico", icon: "📊" },

    /* ── MARZO ── */
    { fecha: "2026-03-02", titulo: "Inicio segundo corte", desc: "Comienza el segundo período de evaluaciones.", cat: "parcial", icon: "📝" },
    { fecha: "2026-03-06", titulo: "Entrega lab Sistemas Operativos", desc: "Entrega del laboratorio práctico SO-240.", cat: "entrega", icon: "📤" },
    { fecha: "2026-03-09", titulo: "Día de la Mujer (recuperación)", desc: "No hay clases. Día compensatorio.", cat: "festivo", icon: "🎉" },
    { fecha: "2026-03-16", titulo: "Semana cultural", desc: "Inicio de la Semana Cultural Universitaria. Actividades artísticas y deportivas.", cat: "institucional", icon: "🎭" },
    { fecha: "2026-03-20", titulo: "Fin semana cultural", desc: "Cierre de la Semana Cultural con evento de clausura.", cat: "institucional", icon: "🏛️" },
    { fecha: "2026-03-23", titulo: "Parcial Redes I", desc: "Segundo parcial RD-250. Aula A-301, 6:00 p.m.", cat: "parcial", icon: "📝" },
    { fecha: "2026-03-24", titulo: "Parcial Sistemas Operativos", desc: "Segundo parcial SO-240. Aula A-105, 2:00 p.m.", cat: "parcial", icon: "📝" },
    { fecha: "2026-03-27", titulo: "Entrega proyecto BD-230", desc: "Entrega del proyecto final de Bases de Datos II.", cat: "entrega", icon: "📤" },
    { fecha: "2026-03-30", titulo: "Semana Santa (inicio)", desc: "Receso académico por Semana Santa. No hay clases.", cat: "festivo", icon: "✝️" },

    /* ── ABRIL ── */
    { fecha: "2026-04-03", titulo: "Semana Santa (fin)", desc: "Fin del receso. Se reanudan clases el lunes 6.", cat: "festivo", icon: "✝️" },
    { fecha: "2026-04-06", titulo: "Reanudación de clases", desc: "Se reanudan actividades académicas normales.", cat: "academico", icon: "🎓" },
    { fecha: "2026-04-10", titulo: "Fin segundo corte", desc: "Fecha límite para registro de notas del segundo corte.", cat: "academico", icon: "🎓" },
    { fecha: "2026-04-13", titulo: "Publicación notas segundo corte", desc: "Notas del segundo corte disponibles en el portal.", cat: "academico", icon: "📊" },
    { fecha: "2026-04-14", titulo: "Inicio tercer corte", desc: "Comienza el tercer y último período de evaluaciones.", cat: "parcial", icon: "📝" },
    { fecha: "2026-04-20", titulo: "Segundo pago matrícula", desc: "Fecha límite para el segundo pago de matrícula financiera (si aplica plan de pagos).", cat: "financiero", icon: "💳" },
    { fecha: "2026-04-24", titulo: "Entrega final ISW-210", desc: "Entrega y sustentación del proyecto final de Ingeniería de Software II.", cat: "entrega", icon: "📤" },
    { fecha: "2026-04-27", titulo: "Parcial final Álgebra Lineal", desc: "Examen final AL-110. Aula A-101, 10:00 a.m.", cat: "parcial", icon: "📝" },

    /* ── MAYO ── */
    { fecha: "2026-05-01", titulo: "Día del Trabajo", desc: "Festivo nacional. No hay clases.", cat: "festivo", icon: "🎉" },
    { fecha: "2026-05-04", titulo: "Parcial final Estructuras de Datos", desc: "Examen final ED-220. Aula A-203, 8:00 a.m.", cat: "parcial", icon: "📝" },
    { fecha: "2026-05-05", titulo: "Parcial final Bases de Datos II", desc: "Examen final BD-230. Lab-1, 9:00 a.m.", cat: "parcial", icon: "📝" },
    { fecha: "2026-05-06", titulo: "Parcial final Redes I", desc: "Examen final RD-250. Aula A-301, 6:00 p.m.", cat: "parcial", icon: "📝" },
    { fecha: "2026-05-07", titulo: "Parcial final Sistemas Operativos", desc: "Examen final SO-240. Aula A-105, 2:00 p.m.", cat: "parcial", icon: "📝" },
    { fecha: "2026-05-08", titulo: "Parcial final ISW-210", desc: "Examen final Ingeniería de Software II. Aula B-102, 10:00 a.m.", cat: "parcial", icon: "📝" },
    { fecha: "2026-05-11", titulo: "Fin tercer corte", desc: "Fecha límite para registro de todas las notas finales.", cat: "academico", icon: "🎓" },
    { fecha: "2026-05-13", titulo: "Publicación notas finales", desc: "Todas las notas definitivas disponibles en el portal.", cat: "academico", icon: "📊" },
    { fecha: "2026-05-15", titulo: "Solicitud de habilitaciones", desc: "Apertura del período para solicitar habilitaciones.", cat: "academico", icon: "📋" },
    { fecha: "2026-05-18", titulo: "Día de la Ascensión", desc: "Festivo nacional. No hay clases.", cat: "festivo", icon: "🎉" },
    { fecha: "2026-05-22", titulo: "Exámenes de habilitación", desc: "Período de habilitaciones para materias reprobadas.", cat: "parcial", icon: "📝" },
    { fecha: "2026-05-25", titulo: "Cierre académico", desc: "Cierre oficial del período académico 2026-1.", cat: "academico", icon: "🎓" },
    { fecha: "2026-05-28", titulo: "Ceremonia de grado", desc: "Ceremonia de graduación para estudiantes que culminan su programa.", cat: "institucional", icon: "🎓" },

    /* ── JUNIO ── */
    { fecha: "2026-06-01", titulo: "Inicio vacaciones", desc: "Receso inter-semestral. No hay actividades académicas.", cat: "academico", icon: "🏖️" },
    { fecha: "2026-06-08", titulo: "Corpus Christi", desc: "Festivo nacional.", cat: "festivo", icon: "🎉" },
    { fecha: "2026-06-15", titulo: "Sagrado Corazón", desc: "Festivo nacional.", cat: "festivo", icon: "🎉" },
    { fecha: "2026-06-22", titulo: "Prematrícula 2026-2", desc: "Apertura de prematrícula para el período 2026-2.", cat: "financiero", icon: "💳" },
    { fecha: "2026-06-29", titulo: "San Pedro y San Pablo", desc: "Festivo nacional.", cat: "festivo", icon: "🎉" }
  ];

  /* ══════════════════════════════════════════
     STATE
  ══════════════════════════════════════════ */
  var now = new Date();
  var currentYear = now.getFullYear();
  var currentMonth = now.getMonth();
  var currentFilter = "all";

  var months = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
  var monthsShort = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];

  /* ══════════════════════════════════════════
     REFS
  ══════════════════════════════════════════ */
  var calCells = document.getElementById("calCells");
  var calMonthTitle = document.getElementById("calMonthTitle");
  var calEventCount = document.getElementById("calEventCount");
  var calPeriodo = document.getElementById("calPeriodo");
  var upcomingList = document.getElementById("upcomingList");
  var upcomingEmpty = document.getElementById("upcomingEmpty");
  var upcomingCount = document.getElementById("upcomingCount");
  var monthEventsList = document.getElementById("monthEventsList");
  var monthEventsEmpty = document.getElementById("monthEventsEmpty");
  var monthEventsCount = document.getElementById("monthEventsCount");

  var modal = document.getElementById("modalEvento");
  var modalIcon = document.getElementById("modalIcon");
  var modalTitle = document.getElementById("modalTitle");
  var modalDate = document.getElementById("modalDate");
  var modalBody = document.getElementById("modalBody");
  var modalCat = document.getElementById("modalCat");

  if (calPeriodo) calPeriodo.textContent = user.periodo || "2026-1";
  if (calEventCount) calEventCount.textContent = eventos.length;

  /* ══════════════════════════════════════════
     FILTERS
  ══════════════════════════════════════════ */
  var filterBtns = document.querySelectorAll(".filterChip");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-cat");
      renderAll();
    });
  });

  document.getElementById("btnClearFilters").addEventListener("click", function () {
    filterBtns.forEach(function (b) { b.classList.remove("active"); });
    document.querySelector('[data-cat="all"]').classList.add("active");
    currentFilter = "all";
    renderAll();
  });

  function filterEvents(list) {
    if (currentFilter === "all") return list;
    return list.filter(function (e) { return e.cat === currentFilter; });
  }

  /* ══════════════════════════════════════════
     CATEGORY LABELS
  ══════════════════════════════════════════ */
  var catLabels = {
    academico: "🎓 Académico",
    parcial: "📝 Parcial",
    entrega: "📤 Entrega",
    financiero: "💳 Financiero",
    festivo: "🎉 Festivo",
    institucional: "🏛️ Institucional"
  };

  var catIcons = {
    academico: "🎓", parcial: "📝", entrega: "📤",
    financiero: "💳", festivo: "🎉", institucional: "🏛️"
  };

  /* ══════════════════════════════════════════
     MODAL
  ══════════════════════════════════════════ */
  function openModal(ev) {
    modalIcon.textContent = ev.icon || catIcons[ev.cat] || "📅";
    modalTitle.textContent = ev.titulo;
    modalDate.textContent = formatDateLong(ev.fecha);
    modalBody.textContent = ev.desc;
    modalCat.innerHTML = '<span class="eventCatBadge ' + ev.cat + '">' + (catLabels[ev.cat] || ev.cat) + '</span>';
    modal.classList.add("open");
  }

  document.getElementById("btnCloseModal").addEventListener("click", function () { modal.classList.remove("open"); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.classList.remove("open"); });

  /* ══════════════════════════════════════════
     DATE HELPERS
  ══════════════════════════════════════════ */
  function pad(n) { return String(n).padStart(2, "0"); }

  function dateKey(y, m, d) { return y + "-" + pad(m + 1) + "-" + pad(d); }

  function formatDateLong(str) {
    var p = str.split("-");
    var d = parseInt(p[2], 10);
    var m = parseInt(p[1], 10) - 1;
    var y = parseInt(p[0], 10);
    return d + " de " + months[m] + " de " + y;
  }

  function isToday(y, m, d) {
    return y === now.getFullYear() && m === now.getMonth() && d === now.getDate();
  }

  function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
  function firstDayOfMonth(y, m) { return new Date(y, m, 1).getDay(); }

  /* ══════════════════════════════════════════
     BUILD CALENDAR GRID
  ══════════════════════════════════════════ */
  function buildCalendar() {
    calCells.innerHTML = "";
    calMonthTitle.textContent = months[currentMonth] + " " + currentYear;

    var totalDays = daysInMonth(currentYear, currentMonth);
    var startDay = firstDayOfMonth(currentYear, currentMonth);
    var prevMonthDays = daysInMonth(currentYear, currentMonth - 1);

    /* index eventos por fecha */
    var evMap = {};
    var filtered = filterEvents(eventos);
    for (var i = 0; i < filtered.length; i++) {
      var key = filtered[i].fecha;
      if (!evMap[key]) evMap[key] = [];
      evMap[key].push(filtered[i]);
    }

    /* días del mes anterior */
    for (var p = startDay - 1; p >= 0; p--) {
      var pd = prevMonthDays - p;
      createCell(pd, true, null);
    }

    /* días del mes actual */
    for (var d = 1; d <= totalDays; d++) {
      var key2 = dateKey(currentYear, currentMonth, d);
      var dayEvents = evMap[key2] || null;
      var today2 = isToday(currentYear, currentMonth, d);
      createCell(d, false, dayEvents, today2);
    }

    /* días del mes siguiente */
    var totalCells = startDay + totalDays;
    var remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (var n = 1; n <= remaining; n++) {
      createCell(n, true, null);
    }
  }

  function createCell(day, outside, events, isToday2) {
    var cell = document.createElement("div");
    cell.className = "calCell";
    if (outside) cell.classList.add("outside");
    if (isToday2) cell.classList.add("today");

    var dateEl = document.createElement("span");
    dateEl.className = "calDate";
    dateEl.textContent = day;
    cell.appendChild(dateEl);

    if (events && events.length > 0) {
      var maxShow = 2;
      for (var i = 0; i < Math.min(events.length, maxShow); i++) {
        (function (ev) {
          var tag = document.createElement("span");
          tag.className = "calEvent " + ev.cat;
          tag.textContent = (ev.icon || "") + " " + ev.titulo;
          tag.addEventListener("click", function (e) {
            e.stopPropagation();
            openModal(ev);
          });
          cell.appendChild(tag);
        })(events[i]);
      }
      if (events.length > maxShow) {
        var more = document.createElement("span");
        more.className = "calMore";
        more.textContent = "+" + (events.length - maxShow) + " más";
        cell.appendChild(more);
      }

      cell.addEventListener("click", function () {
        if (events.length === 1) openModal(events[0]);
      });
    }

    calCells.appendChild(cell);
  }

  /* ══════════════════════════════════════════
     RENDER UPCOMING EVENTS (next 30 days)
  ══════════════════════════════════════════ */
  function renderUpcoming() {
    upcomingList.innerHTML = "";
    var todayStr = dateKey(now.getFullYear(), now.getMonth(), now.getDate());
    var limit = new Date(now);
    limit.setDate(limit.getDate() + 30);
    var limitStr = dateKey(limit.getFullYear(), limit.getMonth(), limit.getDate());

    var filtered = filterEvents(eventos);
    var upcoming = filtered.filter(function (e) { return e.fecha >= todayStr && e.fecha <= limitStr; });
    upcoming.sort(function (a, b) { return a.fecha.localeCompare(b.fecha); });

    upcomingCount.textContent = upcoming.length + " eventos próximos";

    if (upcoming.length === 0) {
      upcomingEmpty.style.display = "block";
      return;
    }
    upcomingEmpty.style.display = "none";

    for (var i = 0; i < upcoming.length; i++) {
      createEventItem(upcoming[i], upcomingList);
    }
  }

  /* ══════════════════════════════════════════
     RENDER MONTH EVENTS
  ══════════════════════════════════════════ */
  function renderMonthEvents() {
    monthEventsList.innerHTML = "";
    var prefix = currentYear + "-" + pad(currentMonth + 1);
    var filtered = filterEvents(eventos);
    var monthEvs = filtered.filter(function (e) { return e.fecha.startsWith(prefix); });
    monthEvs.sort(function (a, b) { return a.fecha.localeCompare(b.fecha); });

    monthEventsCount.textContent = monthEvs.length + " eventos";

    if (monthEvs.length === 0) {
      monthEventsEmpty.style.display = "block";
      return;
    }
    monthEventsEmpty.style.display = "none";

    for (var i = 0; i < monthEvs.length; i++) {
      createEventItem(monthEvs[i], monthEventsList);
    }
  }

  /* ══════════════════════════════════════════
     CREATE EVENT ITEM
  ══════════════════════════════════════════ */
  function createEventItem(ev, container) {
    var parts = ev.fecha.split("-");
    var day = parseInt(parts[2], 10);
    var mon = parseInt(parts[1], 10) - 1;

    var item = document.createElement("div");
    item.className = "eventItem";
    item.innerHTML =
      '<div class="eventDateBox">' +
        '<span class="eventDateDay">' + day + '</span>' +
        '<span class="eventDateMonth">' + monthsShort[mon] + '</span>' +
      '</div>' +
      '<div class="eventInfo">' +
        '<div class="eventTitle">' + (ev.icon || "") + " " + ev.titulo + '</div>' +
        '<div class="eventDesc">' + ev.desc + '</div>' +
        '<div class="eventTime">📅 ' + formatDateLong(ev.fecha) + '</div>' +
      '</div>' +
      '<span class="eventCatBadge ' + ev.cat + '">' + (catLabels[ev.cat] || ev.cat) + '</span>';

    item.addEventListener("click", function () { openModal(ev); });
    container.appendChild(item);
  }

  /* ══════════════════════════════════════════
     NAVIGATION
  ══════════════════════════════════════════ */
  document.getElementById("btnPrevMonth").addEventListener("click", function () {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderAll();
  });

  document.getElementById("btnNextMonth").addEventListener("click", function () {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    renderAll();
  });

  document.getElementById("btnToday").addEventListener("click", function () {
    currentYear = now.getFullYear();
    currentMonth = now.getMonth();
    renderAll();
  });

  /* ══════════════════════════════════════════
     RENDER ALL
  ══════════════════════════════════════════ */
  function renderAll() {
    buildCalendar();
    renderUpcoming();
    renderMonthEvents();
  }

  renderAll();
});