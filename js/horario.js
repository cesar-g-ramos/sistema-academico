document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* ── init global ── */
  SEA.init();

  /* ══════════════════════════════════
     OBTENER HORARIO DESDE MATRÍCULA
  ══════════════════════════════════ */
  function getHorario() {
    var h = [];
    try { h = JSON.parse(localStorage.getItem("sea_horario")) || []; } catch (e) { h = []; }
    return h;
  }

  function getMatricula() {
    var m = [];
    try { m = JSON.parse(localStorage.getItem("sea_matricula")) || []; } catch (e) { m = []; }
    return m;
  }

  function isConfirmed() {
    return localStorage.getItem("sea_matricula_confirmed") === "1";
  }

  /* ══════════════════════════════════
     CONFIGURACIÓN
  ══════════════════════════════════ */
  var days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  var START_HOUR = 7;
  var END_HOUR = 21;

  var rowsEl = document.getElementById("rows");
  var countLabel = document.getElementById("countLabel");
  var noMatriculaMsg = document.getElementById("noMatriculaMsg");
  var gridWrap = document.getElementById("gridWrap");
  var heroPills = document.getElementById("heroPills");

  /* ══════════════════════════════════
     HORA LEGIBLE
  ══════════════════════════════════ */
  function hourLabel(h) {
    var isPM = h >= 12;
    var hh = ((h + 11) % 12) + 1;
    var suf = isPM ? "p.m." : "a.m.";
    return hh + ":00 " + suf;
  }

  /* ══════════════════════════════════
     COLORES POR ASIGNATURA
  ══════════════════════════════════ */
  var colorPalette = [
    { bg: "rgba(29,78,216,.12)",  bd: "rgba(29,78,216,.20)",  tx: "#1e3a8a" },
    { bg: "rgba(16,185,129,.12)", bd: "rgba(16,185,129,.20)", tx: "#065f46" },
    { bg: "rgba(245,158,11,.12)", bd: "rgba(245,158,11,.20)", tx: "#92400e" },
    { bg: "rgba(139,92,246,.12)", bd: "rgba(139,92,246,.20)", tx: "#5b21b6" },
    { bg: "rgba(236,72,153,.12)", bd: "rgba(236,72,153,.20)", tx: "#9d174d" },
    { bg: "rgba(14,165,233,.12)", bd: "rgba(14,165,233,.20)", tx: "#0c4a6e" },
    { bg: "rgba(249,115,22,.12)", bd: "rgba(249,115,22,.20)", tx: "#7c2d12" },
    { bg: "rgba(34,197,94,.12)",  bd: "rgba(34,197,94,.20)",  tx: "#166534" }
  ];

  function getColorMap(horario) {
    var map = {};
    var idx = 0;
    for (var i = 0; i < horario.length; i++) {
      var name = horario[i].asig;
      if (!map[name]) {
        map[name] = colorPalette[idx % colorPalette.length];
        idx++;
      }
    }
    return map;
  }

  /* ══════════════════════════════════
     PILLS DE RESUMEN
  ══════════════════════════════════ */
  function renderPills(matricula, horario) {
    heroPills.innerHTML = "";

    if (matricula.length === 0) return;

    var totalCreditos = 0;
    for (var i = 0; i < matricula.length; i++) {
      totalCreditos += (matricula[i].credits || 0);
    }

    var pill1 = document.createElement("div");
    pill1.style.cssText = "border-radius:18px;border:1px solid rgba(15,23,42,.08);background:rgba(255,255,255,.86);padding:10px 12px;min-width:130px;";
    pill1.innerHTML = '<div style="font-size:12px;color:#64748B;font-weight:800;">Materias</div>' +
      '<div style="font-size:16px;font-weight:950;margin-top:2px;">' + matricula.length + '</div>';
    heroPills.appendChild(pill1);

    var pill2 = document.createElement("div");
    pill2.style.cssText = "border-radius:18px;border:1px solid rgba(15,23,42,.08);background:rgba(255,255,255,.86);padding:10px 12px;min-width:130px;";
    pill2.innerHTML = '<div style="font-size:12px;color:#64748B;font-weight:800;">Créditos</div>' +
      '<div style="font-size:16px;font-weight:950;margin-top:2px;">' + totalCreditos + '</div>';
    heroPills.appendChild(pill2);

    var pill3 = document.createElement("div");
    pill3.style.cssText = "border-radius:18px;border:1px solid rgba(15,23,42,.08);background:rgba(255,255,255,.86);padding:10px 12px;min-width:130px;";
    pill3.innerHTML = '<div style="font-size:12px;color:#64748B;font-weight:800;">Bloques</div>' +
      '<div style="font-size:16px;font-weight:950;margin-top:2px;">' + horario.length + '</div>';
    heroPills.appendChild(pill3);
  }

  /* ══════════════════════════════════
     CONSTRUIR GRILLA
  ══════════════════════════════════ */
  function buildGrid(horario) {
    rowsEl.innerHTML = "";

    var colorMap = getColorMap(horario);

    for (var h = START_HOUR; h < END_HOUR; h++) {
      /* columna de hora */
      var time = document.createElement("div");
      time.className = "timeCell";
      time.textContent = hourLabel(h) + " – " + hourLabel(h + 1);
      rowsEl.appendChild(time);

      /* celdas por día */
      for (var d = 0; d < days.length; d++) {
        var slot = document.createElement("div");
        slot.className = "slot";

        /* buscar evento */
        var ev = null;
        for (var k = 0; k < horario.length; k++) {
          if (horario[k].dia === days[d] && Number(horario[k].hora) === h) {
            ev = horario[k];
            break;
          }
        }

        if (ev) {
          var c = colorMap[ev.asig] || colorPalette[0];
          var box = document.createElement("div");
          box.className = "event";
          box.style.background = c.bg;
          box.style.borderColor = c.bd;
          box.style.color = c.tx;
          box.innerHTML =
            '<div class="t">' + ev.asig + '</div>' +
            '<div class="s">' + (ev.codigo || "") + ' • ' + ev.docente + ' • ' + ev.aula + '</div>';
          slot.appendChild(box);
        }

        rowsEl.appendChild(slot);
      }
    }
  }

  /* ══════════════════════════════════
     INIT
  ══════════════════════════════════ */
  var horario = getHorario();
  var matricula = getMatricula();

  if (!isConfirmed() || horario.length === 0) {
    /* no hay matrícula confirmada */
    noMatriculaMsg.style.display = "block";
    gridWrap.style.display = "none";
    countLabel.textContent = "Sin horario";
  } else {
    noMatriculaMsg.style.display = "none";
    gridWrap.style.display = "block";
    countLabel.textContent = horario.length + " clases";
    renderPills(matricula, horario);
    buildGrid(horario);
  }
});