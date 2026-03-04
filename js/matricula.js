document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* ── init global ── */
  var user = SEA.init();

  /* ══════════════════════════════════════════
     VERIFICAR PAGO FINANCIERO
  ══════════════════════════════════════════ */
  var blockedCard     = document.getElementById("blockedCard");
  var academicContent = document.getElementById("academicContent");
  var blockedStatus   = document.getElementById("blockedStatus");

  function checkFinancial() {
    var fin = null;
    try {
      fin = JSON.parse(localStorage.getItem("sea_financiera"));
    } catch (e) {
      fin = null;
    }

    if (!fin || !fin.generada) {
      if (blockedCard) blockedCard.style.display = "block";
      if (academicContent) academicContent.style.display = "none";
      if (blockedStatus) {
        blockedStatus.innerHTML =
          '<span style="color:#B91C1C;font-weight:900;">' +
          "⚠️ No se ha generado la liquidación financiera.</span>";
      }
      return false;
    }

    var pagado = 0;
    if (fin.pagos && Array.isArray(fin.pagos)) {
      for (var i = 0; i < fin.pagos.length; i++) {
        pagado += (fin.pagos[i].monto || 0);
      }
    }
    var saldo = (fin.total || 0) - pagado;

    if (saldo > 0) {
      if (blockedCard) blockedCard.style.display = "block";
      if (academicContent) academicContent.style.display = "none";
      if (blockedStatus) {
        blockedStatus.innerHTML =
          '<span style="color:#92400e;font-weight:900;">Saldo pendiente: ' +
          SEA.money(saldo) +
          "</span><br>" +
          '<span style="color:#64748B;">Total: ' +
          SEA.money(fin.total) +
          " • Pagado: " +
          SEA.money(pagado) +
          "</span>";
      }
      return false;
    }

    if (blockedCard) blockedCard.style.display = "none";
    if (academicContent) academicContent.style.display = "block";
    return true;
  }

  var financialOk = checkFinancial();
  if (!financialOk) {
    console.log("Matrícula académica bloqueada: pago financiero pendiente");
    return;
  }

  /* ══════════════════════════════════════════
     CONSTANTES
  ══════════════════════════════════════════ */
  var MAX_CREDITS = 18;

  var fin = null;
  try {
    fin = JSON.parse(localStorage.getItem("sea_financiera"));
  } catch (e) {
    fin = null;
  }
  if (fin && fin.maxCreditos) MAX_CREDITS = fin.maxCreditos;

  var maxCreditsEl = document.getElementById("maxCredits");
  if (maxCreditsEl) maxCreditsEl.textContent = MAX_CREDITS;

  /* ══════════════════════════════════════════
     CATÁLOGO DE ASIGNATURAS
  ══════════════════════════════════════════ */
  var catalog = [
    /* ───── Plan de estudios (6) ───── */
    {
      id: "ISW210", name: "Ingeniería de Software II", code: "ISW-210",
      credits: 3,
      slots: [{ dia: "Lunes", hora: 10 }, { dia: "Viernes", hora: 7 }],
      docente: "Ing. Andrés Pardo", aula: "B-102", area: "Plan de estudios"
    },
    {
      id: "ED220", name: "Estructuras de Datos", code: "ED-220", credits: 3,
      slots: [{ dia: "Lunes", hora: 8 }, { dia: "Miércoles", hora: 8 }],
      docente: "Ing. Laura Mena", aula: "A-203", area: "Plan de estudios"
    },
    {
      id: "BD230", name: "Bases de Datos II", code: "BD-230", credits: 3,
      slots: [{ dia: "Martes", hora: 9 }, { dia: "Jueves", hora: 9 }],
      docente: "Ing. Camilo Rivera", aula: "Lab-1", area: "Plan de estudios"
    },
    {
      id: "SO240", name: "Sistemas Operativos", code: "SO-240", credits: 3,
      slots: [{ dia: "Miércoles", hora: 14 }, { dia: "Viernes", hora: 14 }],
      docente: "Ing. Paola Díaz", aula: "A-105", area: "Plan de estudios"
    },
    {
      id: "RD250", name: "Redes I", code: "RD-250", credits: 3,
      slots: [{ dia: "Jueves", hora: 18 }, { dia: "Viernes", hora: 18 }],
      docente: "Ing. Juan Cárdenas", aula: "A-301", area: "Plan de estudios"
    },
    {
      id: "PI260", name: "Proyecto Integrador", code: "PI-260", credits: 3,
      slots: [{ dia: "Sábado", hora: 8 }, { dia: "Sábado", hora: 9 }],
      docente: "Coordinación", aula: "A-201", area: "Plan de estudios"
    },

    /* ───── Ciencias Básicas (3) ───── */
    {
      id: "AL110", name: "Álgebra Lineal", code: "AL-110", credits: 3,
      slots: [{ dia: "Lunes", hora: 10 }, { dia: "Miércoles", hora: 12 }],
      docente: "Lic. María Torres", aula: "A-101", area: "Ciencias Básicas"
    },
    {
      id: "CB120", name: "Cálculo Multivariable", code: "CB-120", credits: 4,
      slots: [
        { dia: "Martes", hora: 7 }, { dia: "Jueves", hora: 7 },
        { dia: "Sábado", hora: 7 }
      ],
      docente: "Lic. Roberto Sánchez", aula: "A-102", area: "Ciencias Básicas"
    },
    {
      id: "PB130", name: "Probabilidad y Estadística", code: "PB-130",
      credits: 3,
      slots: [{ dia: "Lunes", hora: 8 }, { dia: "Jueves", hora: 9 }],
      docente: "Lic. Gloria Peña", aula: "A-103", area: "Ciencias Básicas"
    },

    /* ───── Complementarias (4) ───── */
    {
      id: "ET205", name: "Ética Profesional", code: "ET-205", credits: 2,
      slots: [{ dia: "Martes", hora: 16 }],
      docente: "Mg. Diana Ríos", aula: "A-110", area: "Complementarias"
    },
    {
      id: "MD215", name: "Matemáticas Discretas", code: "MD-215", credits: 3,
      slots: [{ dia: "Jueves", hora: 10 }, { dia: "Viernes", hora: 10 }],
      docente: "Lic. Sergio Mora", aula: "A-205", area: "Complementarias"
    },
    {
      id: "CO225", name: "Comunicación Oral y Escrita", code: "CO-225",
      credits: 2,
      slots: [{ dia: "Viernes", hora: 16 }],
      docente: "Lic. Ana Beltrán", aula: "A-108", area: "Complementarias"
    },
    {
      id: "ME235", name: "Metodología de Investigación", code: "ME-235",
      credits: 2,
      slots: [{ dia: "Sábado", hora: 11 }],
      docente: "Mg. Julio Ramos", aula: "A-109", area: "Complementarias"
    },

    /* ───── Electivas (6) ───── */
    {
      id: "IA310", name: "Inteligencia Artificial", code: "IA-310",
      credits: 3,
      slots: [{ dia: "Miércoles", hora: 16 }, { dia: "Viernes", hora: 12 }],
      docente: "Ing. Felipe Vargas", aula: "Lab-2", area: "Electivas"
    },
    {
      id: "SE320", name: "Seguridad Informática", code: "SE-320", credits: 2,
      slots: [{ dia: "Viernes", hora: 9 }],
      docente: "Ing. Marta López", aula: "A-302", area: "Electivas"
    },
    {
      id: "DW330", name: "Desarrollo Web Full Stack", code: "DW-330",
      credits: 3,
      slots: [{ dia: "Lunes", hora: 16 }, { dia: "Miércoles", hora: 18 }],
      docente: "Ing. Carlos Mejía", aula: "Lab-3", area: "Electivas"
    },
    {
      id: "ML340", name: "Machine Learning", code: "ML-340", credits: 3,
      slots: [{ dia: "Martes", hora: 14 }, { dia: "Jueves", hora: 14 }],
      docente: "PhD. Andrea Ruiz", aula: "Lab-4", area: "Electivas"
    },
    {
      id: "CC350", name: "Cloud Computing", code: "CC-350", credits: 2,
      slots: [{ dia: "Sábado", hora: 10 }],
      docente: "Ing. Luis Herrera", aula: "Lab-2", area: "Electivas"
    },
    {
      id: "MO360", name: "Desarrollo Móvil", code: "MO-360", credits: 3,
      slots: [{ dia: "Martes", hora: 11 }, { dia: "Jueves", hora: 11 }],
      docente: "Ing. Valentina Cruz", aula: "Lab-3", area: "Electivas"
    },

    /* ───── Humanidades (2) ───── */
    {
      id: "FI105", name: "Filosofía del Pensamiento", code: "FI-105",
      credits: 2,
      slots: [{ dia: "Lunes", hora: 18 }],
      docente: "PhD. Héctor Navarro", aula: "C-201", area: "Humanidades"
    },
    {
      id: "IN125", name: "Inglés Técnico IV", code: "IN-125", credits: 2,
      slots: [{ dia: "Martes", hora: 18 }],
      docente: "Lic. James Rodríguez", aula: "C-105", area: "Humanidades"
    }
  ];

  /* ══════════════════════════════════════════
     ALERT
  ══════════════════════════════════════════ */
  var alertBox = document.getElementById("alertBox");
  function showAlert(t, type) {
    if (!alertBox) return;
    alertBox.hidden = false;
    alertBox.className = "alertx " + (type || "warn");
    alertBox.textContent = t;
  }
  function hideAlert() {
    if (!alertBox) return;
    alertBox.hidden = true;
  }

  /* ══════════════════════════════════════════
     STATE
  ══════════════════════════════════════════ */
  function loadSelection() {
    var s = [];
    try {
      s = JSON.parse(localStorage.getItem("sea_matricula")) || [];
    } catch (e) {
      s = [];
    }
    return Array.isArray(s) ? s : [];
  }
  function saveSelection(sel) {
    localStorage.setItem("sea_matricula", JSON.stringify(sel));
  }
  function isConfirmed() {
    return localStorage.getItem("sea_matricula_confirmed") === "1";
  }
  function setConfirmed() {
    localStorage.setItem("sea_matricula_confirmed", "1");
  }

  var selected = loadSelection();

  /* ══════════════════════════════════════════
     CONTEO: MATERIAS PENDIENTES + BADGE
  ══════════════════════════════════════════ */
  var catalogCountEl = document.getElementById("catalogCount");
  var pendingCountEl = document.getElementById("pendingCount");

  function getPendingCount() {
    var pending = 0;
    for (var i = 0; i < catalog.length; i++) {
      if (!isSelected(catalog[i].id)) pending++;
    }
    return pending;
  }

  function updateCatalogCount() {
    var pending = getPendingCount();
    if (catalogCountEl) catalogCountEl.textContent = pending;
    if (pendingCountEl) pendingCountEl.textContent = pending;
  }

  /* ══════════════════════════════════════════
     CRÉDITOS
  ══════════════════════════════════════════ */
  function totalCredits(sel) {
    var t = 0;
    for (var i = 0; i < sel.length; i++) t += sel[i].credits || 0;
    return t;
  }
  function remainingCredits() {
    return MAX_CREDITS - totalCredits(selected);
  }

  function updateCredits() {
    var sel = totalCredits(selected);
    var remain = MAX_CREDITS - sel;
    var pct =
      MAX_CREDITS > 0
        ? Math.min(Math.round((sel / MAX_CREDITS) * 100), 100)
        : 0;

    var selCreditsEl = document.getElementById("selCredits");
    if (selCreditsEl) selCreditsEl.textContent = sel;

    var remainEl = document.getElementById("remainCredits");
    if (remainEl) {
      remainEl.textContent = remain;
      if (remain <= 0) remainEl.style.color = "#B91C1C";
      else if (remain <= 4) remainEl.style.color = "#92400e";
      else remainEl.style.color = "";
    }

    var bar = document.getElementById("creditBar");
    var label = document.getElementById("progressLabel");

    if (bar) {
      bar.style.width = pct + "%";
      if (pct <= 50) bar.className = "progressFill green";
      else if (pct <= 80) bar.className = "progressFill yellow";
      else bar.className = "progressFill red";
    }

    if (label) {
      if (sel === 0) label.textContent = "Selecciona asignaturas para llenar tu horario";
      else label.textContent = sel + " de " + MAX_CREDITS + " créditos seleccionados (" + pct + "%)";
    }
  }

  /* ══════════════════════════════════════════
     CONFLICTOS DE HORARIO
  ══════════════════════════════════════════ */
  function hasConflict(candidate, selCourses) {
    var map = {};
    for (var i = 0; i < selCourses.length; i++) {
      for (var j = 0; j < selCourses[i].slots.length; j++) {
        var sl = selCourses[i].slots[j];
        map[sl.dia + "-" + sl.hora] = selCourses[i].code;
      }
    }
    for (var k = 0; k < candidate.slots.length; k++) {
      var s = candidate.slots[k];
      var key = s.dia + "-" + s.hora;
      if (map[key]) return s.dia + " " + s.hora + ":00 (choca con " + map[key] + ")";
    }
    return null;
  }

  /* ══════════════════════════════════════════
     REFS
  ══════════════════════════════════════════ */
  var pendingBtn = document.getElementById("pendingBtn");
  var acc = document.getElementById("catalogAcc");

  var selList = document.getElementById("selList");
  var selEmpty = document.getElementById("selEmpty");
  var btnEnroll = document.getElementById("btnEnroll");
  var lockMsg = document.getElementById("lockMsg");
  var msGrid = document.getElementById("msGrid");

  var days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  var dayShort = { Lunes: "Lun", Martes: "Mar", Miércoles: "Mié", Jueves: "Jue", Viernes: "Vie", Sábado: "Sáb" };
  var START = 7, END = 20;

  function slotText(slots) {
    var p = [];
    for (var i = 0; i < slots.length; i++) {
      p.push(dayShort[slots[i].dia] + " " + String(slots[i].hora).padStart(2, "0") + ":00");
    }
    return p.join(" · ");
  }

  function shortName(n) {
    return n.length > 16 ? n.slice(0, 16) + "…" : n;
  }

  function isSelected(id) {
    for (var i = 0; i < selected.length; i++) {
      if (selected[i].id === id) return true;
    }
    return false;
  }

  /* ══════════════════════════════════════════
     TOGGLE DESPLEGABLE
  ══════════════════════════════════════════ */
  function setCatalogOpen(open) {
    if (!pendingBtn || !acc) return;
    pendingBtn.setAttribute("aria-expanded", String(open));
    acc.hidden = !open;
  }

  if (pendingBtn && acc) {
    pendingBtn.addEventListener("click", function () {
      if (isConfirmed()) return;
      var isOpen = pendingBtn.getAttribute("aria-expanded") === "true";
      setCatalogOpen(!isOpen);
    });
  }

  /* ══════════════════════════════════════════
     MINI GRILLA HORARIO
  ══════════════════════════════════════════ */
  function renderMiniGrid() {
    if (!msGrid) return;
    msGrid.innerHTML = "";

    var map = {};
    for (var i = 0; i < selected.length; i++) {
      for (var j = 0; j < selected[i].slots.length; j++) {
        var sl = selected[i].slots[j];
        map[sl.dia + "-" + sl.hora] = selected[i];
      }
    }

    for (var h = START; h <= END; h++) {
      var t = document.createElement("div");
      t.className = "msTime";
      t.textContent = String(h).padStart(2, "0") + ":00";
      msGrid.appendChild(t);

      for (var d = 0; d < days.length; d++) {
        var cell = document.createElement("div");
        cell.className = "msCell";
        var key = days[d] + "-" + h;

        if (map[key]) {
          var block = document.createElement("div");
          block.className = "msBlock";
          block.innerHTML =
            '<div class="s1">' + shortName(map[key].name) + "</div>" +
            '<div class="s2">' + map[key].code + " · " + map[key].aula + "</div>";
          cell.appendChild(block);
        }

        msGrid.appendChild(cell);
      }
    }
  }

  /* ══════════════════════════════════════════
     RENDER SELECCIÓN
  ══════════════════════════════════════════ */
  function renderSelection() {
    if (!selList || !selEmpty) return;

    selList.innerHTML = "";
    selEmpty.style.display = selected.length === 0 ? "block" : "none";

    for (var i = 0; i < selected.length; i++) {
      (function (c) {
        var item = document.createElement("div");
        item.className = "selItem";
        item.innerHTML =
          "<div>" +
            '<div class="siTitle"><span class="codeTag">' + c.code + "</span> " + c.name + "</div>" +
            '<div class="siMeta">' + c.credits + " cr · " + c.docente + " · Aula " + c.aula + " · " + slotText(c.slots) + "</div>" +
          "</div>";

        var btn = document.createElement("button");
        btn.className = "btnRemove";
        btn.type = "button";
        btn.textContent = "✕ Quitar";
        btn.disabled = isConfirmed();
        btn.addEventListener("click", function () { removeCourse(c.id); });

        item.appendChild(btn);
        selList.appendChild(item);
      })(selected[i]);
    }

    updateCredits();

    if (btnEnroll) {
      if (isConfirmed()) btnEnroll.disabled = true;
      else btnEnroll.disabled = selected.length === 0;
    }

    renderMiniGrid();
  }

  /* ══════════════════════════════════════════
     AGRUPAR CATÁLOGO PENDIENTE POR ÁREA
  ══════════════════════════════════════════ */
  function groupCatalogPending() {
    var g = {};
    for (var i = 0; i < catalog.length; i++) {
      if (isSelected(catalog[i].id)) continue; // ✅ solo pendientes
      var k = catalog[i].area || "Asignaturas";
      if (!g[k]) g[k] = [];
      g[k].push(catalog[i]);
    }
    return g;
  }

  /* ══════════════════════════════════════════
     RENDER CATÁLOGO (SOLO PENDIENTES)
  ══════════════════════════════════════════ */
  function renderCatalog() {
    if (!acc) return;

    var groups = groupCatalogPending();
    acc.innerHTML = "";

    var keys = Object.keys(groups);
    if (keys.length === 0) {
      acc.innerHTML =
        '<div class="emptyCatalog">' +
          "✅ Ya no tienes materias pendientes por matricular." +
        "</div>";
      updateCatalogCount();
      return;
    }

    for (var gi = 0; gi < keys.length; gi++) {
      (function (gname, gindex) {
        var list = groups[gname];
        if (!list || list.length === 0) return;

        var item = document.createElement("div");
        item.className = "accItem" + (gindex === 0 ? " open" : "");

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "accBtn";
        btn.innerHTML =
          '<span class="left">' +
            "<span>📁 " + gname + "</span>" +
            '<span class="tag">' + list.length + " materias</span>" +
          "</span>" +
          "<span>▾</span>";

        btn.addEventListener("click", function () {
          if (!isConfirmed()) item.classList.toggle("open");
        });

        var body = document.createElement("div");
        body.className = "accBody";

        for (var ci = 0; ci < list.length; ci++) {
          (function (c) {
            var row = document.createElement("div");
            row.className = "courseRow";

            var left = document.createElement("div");
            left.className = "cLeft";
            left.innerHTML =
              '<div class="cTitle">' +
                '<span class="codeTag">' + c.code + "</span> " + c.name +
              "</div>" +
              '<div class="cMeta">' +
                '<span class="cMetaItem">📚 ' + c.credits + " créditos</span>" +
                '<span class="cMetaItem">👤 ' + c.docente + "</span>" +
                '<span class="cMetaItem">🏫 Aula ' + c.aula + "</span>" +
                '<span class="cMetaItem">🕐 ' + slotText(c.slots) + "</span>" +
              "</div>";

            var right = document.createElement("div");
            right.className = "cRight";

            var badge = document.createElement("div");
            badge.className = "badge";
            badge.textContent = c.credits + " cr";

            var add = document.createElement("button");
            add.className = "btnAdd";
            add.type = "button";

            if (isConfirmed()) {
              add.textContent = "Bloqueado";
              add.disabled = true;
            } else {
              add.textContent = "+ Agregar";
              add.disabled = false;
            }

            add.addEventListener("click", function () { addCourse(c.id); });

            right.appendChild(badge);
            right.appendChild(add);

            row.appendChild(left);
            row.appendChild(right);
            body.appendChild(row);
          })(list[ci]);
        }

        item.appendChild(btn);
        item.appendChild(body);
        acc.appendChild(item);
      })(keys[gi], gi);
    }

    updateCatalogCount();
  }

  /* ══════════════════════════════════════════
     AGREGAR ASIGNATURA
  ══════════════════════════════════════════ */
  function addCourse(id) {
    hideAlert();

    if (isConfirmed()) {
      showAlert("Matrícula confirmada. No se pueden agregar más asignaturas.", "warn");
      return;
    }

    var c = null;
    for (var i = 0; i < catalog.length; i++) {
      if (catalog[i].id === id) { c = catalog[i]; break; }
    }
    if (!c) return;

    if (isSelected(id)) {
      showAlert("⚠️ " + c.code + " — " + c.name + " ya está en tu selección.", "warn");
      return;
    }

    var conflict = hasConflict(c, selected);
    if (conflict) {
      showAlert("⚠️ Choque de horario: " + conflict + ". No se puede agregar " + c.code + ".", "bad");
      return;
    }

    if (totalCredits(selected) + c.credits > MAX_CREDITS) {
      showAlert(
        "❌ Excedes el límite de " + MAX_CREDITS + " créditos. " +
        c.code + " necesita " + c.credits + " cr pero solo tienes " +
        remainingCredits() + " disponibles.",
        "bad"
      );
      return;
    }

    selected.push(c);
    saveSelection(selected);

    renderCatalog();
    renderSelection();

    showAlert(
      "✅ " + c.code + " — " + c.name + " agregada (" + c.credits +
      " cr). Disponibles: " + remainingCredits() + " créditos.",
      "good"
    );
  }

  /* ══════════════════════════════════════════
     REMOVER ASIGNATURA
  ══════════════════════════════════════════ */
  function removeCourse(id) {
    hideAlert();

    if (isConfirmed()) {
      showAlert("Matrícula confirmada.", "warn");
      return;
    }

    var name = "", code = "", cr = 0;
    var newSel = [];

    for (var i = 0; i < selected.length; i++) {
      if (selected[i].id === id) {
        name = selected[i].name;
        code = selected[i].code;
        cr = selected[i].credits;
      } else {
        newSel.push(selected[i]);
      }
    }

    selected = newSel;
    saveSelection(selected);

    renderCatalog();
    renderSelection();

    showAlert(
      "↩ " + code + " — " + name + " removida (+" + cr +
      " cr liberados). Disponibles: " + remainingCredits() + " créditos.",
      "warn"
    );
  }

  /* ══════════════════════════════════════════
     CONFIRMAR MATRÍCULA
  ══════════════════════════════════════════ */
  if (btnEnroll) {
    btnEnroll.addEventListener("click", function (e) {
      e.preventDefault();
      hideAlert();

      if (isConfirmed()) {
        showAlert("La matrícula ya fue confirmada anteriormente.", "warn");
        return;
      }
      if (selected.length === 0) {
        showAlert("❌ Debes seleccionar al menos una asignatura.", "bad");
        return;
      }

      // Re-check financiera
      try {
        var finCheck = null;
        try { finCheck = JSON.parse(localStorage.getItem("sea_financiera")); }
        catch (parseErr) { finCheck = null; }

        if (finCheck && finCheck.generada) {
          var pagado = 0;
          if (finCheck.pagos && Array.isArray(finCheck.pagos)) {
            for (var p = 0; p < finCheck.pagos.length; p++) {
              pagado += (finCheck.pagos[p].monto || 0);
            }
          }
          var saldoPendiente = (finCheck.total || 0) - pagado;
          if (saldoPendiente > 0) {
            showAlert(
              "❌ Debes completar el pago de tu matrícula financiera antes de confirmar. " +
              "Saldo pendiente: " + SEA.money(saldoPendiente),
              "bad"
            );
            return;
          }
        }
      } catch (err) {
        console.warn("No se pudo validar financiera al confirmar:", err);
      }

      try {
        // Guardar horario final
        var horario = [];
        for (var i = 0; i < selected.length; i++) {
          for (var j = 0; j < selected[i].slots.length; j++) {
            var sl = selected[i].slots[j];
            horario.push({
              dia: sl.dia,
              hora: sl.hora,
              asig: selected[i].name,
              codigo: selected[i].code,
              docente: selected[i].docente,
              aula: selected[i].aula
            });
          }
        }
        localStorage.setItem("sea_horario", JSON.stringify(horario));

        setConfirmed();
        if (lockMsg) lockMsg.hidden = false;

        showAlert(
          "✅ Matrícula académica confirmada — " +
          selected.length + " asignaturas, " +
          totalCredits(selected) + " créditos. Tu horario ha sido generado.",
          "good"
        );

        renderCatalog();
        renderSelection();

        // cerrar desplegable al confirmar
        setCatalogOpen(false);

      } catch (confirmErr) {
        showAlert("❌ Error al confirmar la matrícula: " + confirmErr.message, "bad");
      }
    });
  }

  /* ══════════════════════════════════════════
     INIT
  ══════════════════════════════════════════ */
  if (lockMsg && isConfirmed()) lockMsg.hidden = false;

  renderCatalog();
  renderSelection();

  // catálogo cerrado al cargar
  setCatalogOpen(false);

  console.log("✅ Módulo de matrícula académica inicializado");
});