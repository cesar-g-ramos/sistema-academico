// notas.js
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  SEA.init();

  /* ══════════════════════════════════════════
     HELPERS STORAGE
  ══════════════════════════════════════════ */
  function safeJSON(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key));
      return v === null || v === undefined ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  function getMatricula() {
    var m = safeJSON("sea_matricula", []);
    return Array.isArray(m) ? m : [];
  }

  function isConfirmed() {
    return localStorage.getItem("sea_matricula_confirmed") === "1";
  }

  function getNotas() {
    var n = safeJSON("sea_notas", []);
    return Array.isArray(n) ? n : [];
  }

  function saveNotas(notas) {
    localStorage.setItem("sea_notas", JSON.stringify(Array.isArray(notas) ? notas : []));
  }

  /* ══════════════════════════════════════════
     (OPCIONAL) SEED DEMO
     - Solo si NO hay matrícula confirmada y NO hay matrícula seleccionada
     - Para que no “contamine” cuando ya estás matriculando
  ══════════════════════════════════════════ */
  function seedNotasDemoIfEmpty() {
    var ya = getNotas();
    if (ya.length) return;

    var mat = getMatricula();
    if (isConfirmed() || (Array.isArray(mat) && mat.length)) return;

    var demo = [
      { cod: "ISW-210", asig: "Ingeniería de Software II", credits: 3, docente: "Ing. Andrés Pardo", n1: 2.4, n2: 2.6, n3: 2.8 },
      { cod: "ED-220",  asig: "Estructuras de Datos",      credits: 3, docente: "Ing. Laura Mena",   n1: 3.8, n2: 3.4, n3: 3.6 },
      { cod: "BD-230",  asig: "Bases de Datos II",         credits: 3, docente: "Ing. Camilo Rivera", n1: 3.0, n2: 2.9, n3: 3.1 },
      { cod: "SO-240",  asig: "Sistemas Operativos",       credits: 3, docente: "Ing. Paola Díaz",   n1: 4.2, n2: 4.0, n3: 4.1 },
      { cod: "RD-250",  asig: "Redes I",                   credits: 3, docente: "Ing. Juan Cárdenas", n1: 2.1, n2: 2.3, n3: 2.0 }
    ];
    saveNotas(demo);
  }

  /* ══════════════════════════════════════════
     SINCRONIZAR MATRICULA → NOTAS
     - Toma sea_matricula (tu selección)
     - Crea filas en sea_notas con n1/n2/n3 = null (sin calificación)
     - Si ya existe por código, NO duplica
     - Si cambiaron docente/creditos/nombre, actualiza esos campos
  ══════════════════════════════════════════ */
function syncMatriculaToNotas() {

  // SOLO si la matrícula fue confirmada
  if (localStorage.getItem("sea_matricula_confirmed") !== "1") {
    return;
  }

  var sel = [];
  try { 
    sel = JSON.parse(localStorage.getItem("sea_matricula")) || []; 
  } catch (e) { 
    sel = []; 
  }

  if (!Array.isArray(sel) || sel.length === 0) return;

  var notas = getNotas();

  sel.forEach(function (c) {

    var cod = c.code || c.cod;
    if (!cod) return;

    var exists = notas.some(function (n) { 
      return n.cod === cod; 
    });

    if (!exists) {

      notas.push({
        cod: cod,
        asig: c.name || c.asig,
        credits: c.credits || 0,
        docente: c.docente || "Por asignar",

        // SIN NOTAS TODAVÍA
        n1: null,
        n2: null,
        n3: null
      });

    }

  });

  saveNotas(notas);
}

  /* ══════════════════════════════════════════
     CÁLCULOS / FORMATO
  ══════════════════════════════════════════ */
  function hasValue(x) {
    return !(x === null || x === undefined || x === "");
  }

  function definitiva(n1, n2, n3) {
    var any = hasValue(n1) || hasValue(n2) || hasValue(n3);
    if (!any) return null; // EN CURSO
    return Math.round(((Number(n1) || 0) + (Number(n2) || 0) + (Number(n3) || 0)) / 3 * 10) / 10;
  }

  function fmt(n) {
    if (!hasValue(n)) return "—";
    return Number(n).toFixed(1);
  }

  function noteColor(val) {
    // neutral
    if (val === null) return { bg: "rgba(100,116,139,.14)", tx: "#334155" };
    if (val >= 4.0) return { bg: "rgba(34,197,94,.14)",  tx: "#166534" };
    if (val >= 3.0) return { bg: "rgba(245,158,11,.14)", tx: "#92400e" };
    return               { bg: "rgba(239,68,68,.14)",  tx: "#7f1d1d" };
  }

  function noteBadge(val) {
    if (val === null) {
      return '<span style="display:inline-block;padding:5px 10px;border-radius:999px;font-weight:950;font-size:13px;background:rgba(100,116,139,.14);color:#334155;">En curso</span>';
    }
    var c = noteColor(val);
    return '<span style="display:inline-block;padding:5px 10px;border-radius:999px;font-weight:950;font-size:13px;background:' + c.bg + ';color:' + c.tx + ';">' + fmt(val) + '</span>';
  }

  function miniNote(val) {
    if (!hasValue(val)) return "—";
    var n = Number(val);
    var c = noteColor(n);
    return '<span style="color:' + c.tx + ';font-weight:800;">' + fmt(n) + "</span>";
  }

  function estadoBadge(def) {
    if (def === null) {
      return '<span style="display:inline-flex;align-items:center;padding:6px 10px;border-radius:999px;font-weight:950;font-size:12px;background:rgba(100,116,139,.12);color:#334155;border:1px solid rgba(100,116,139,.18);">En curso</span>';
    }
    if (def >= 4.0) return '<span class="badge ok">Excelente</span>';
    if (def >= 3.0) return '<span class="badge warn">Aprobada</span>';
    return '<span class="badge bad">Reprobada</span>';
  }

  function calcStats(all) {
    var suma = 0, totalCr = 0, countConNota = 0;

    for (var i = 0; i < all.length; i++) {
      var def = definitiva(all[i].n1, all[i].n2, all[i].n3);
      if (def !== null) { suma += def; countConNota++; }
      totalCr += (all[i].credits || 0);
    }

    return {
      promedio: countConNota > 0 ? (suma / countConNota) : null,
      total: all.length,
      totalCr: totalCr
    };
  }

  function calcAvgCorte(list, key) {
    if (list.length === 0) return "—";
    var s = 0, c = 0;
    for (var i = 0; i < list.length; i++) {
      var v = list[i][key];
      if (!hasValue(v)) continue;
      s += (Number(v) || 0);
      c++;
    }
    if (c === 0) return "—";
    return miniNote(s / c);
  }

  /* ══════════════════════════════════════════
     REFS
  ══════════════════════════════════════════ */
  var tbody        = document.getElementById("tbodyNotas");
  var countLabel   = document.getElementById("countLabel");
  var promedioEl   = document.getElementById("promedioGeneral");
  var countTotalEl = document.getElementById("countTotal");
  var totalCrEl    = document.getElementById("totalCreditos");
  var countHabsEl  = document.getElementById("countHabs");

  // Modal
  var modal     = document.getElementById("modalHab");
  var mSub      = document.getElementById("mSub");
  var mToast    = document.getElementById("mToast");
  var habMotivo = document.getElementById("habMotivo");

  // Habilitaciones
  var habListEl  = document.getElementById("habList");
  var habEmpty   = document.getElementById("habEmpty");
  var habCount   = document.getElementById("habCount");
  var habLegend  = document.getElementById("habLegend");
  var btnRefresh = document.getElementById("btnRefreshHab");

  var currentModalRow = null;

  /* ══════════════════════════════════════════
     MODAL + HABILITACIONES
  ══════════════════════════════════════════ */
  function hasHabForCod(cod) {
    var habs = SEA.getHabilitaciones();
    for (var i = 0; i < habs.length; i++) {
      if (habs[i].cod === cod) return habs[i];
    }
    return null;
  }

  function openModal(row) {
    var def = definitiva(row.n1, row.n2, row.n3);
    currentModalRow = row;

    if (mSub) {
      mSub.textContent =
        row.asig + " • " + row.cod +
        " • Docente: " + (row.docente || "—") +
        " • Definitiva: " + (def === null ? "En curso" : fmt(def));
    }

    if (habMotivo) habMotivo.value = "";
    if (mToast) { mToast.style.display = "none"; mToast.textContent = ""; }

    var existing = hasHabForCod(row.cod);
    if (existing && mToast) {
      mToast.style.display = "block";
      mToast.style.background = "rgba(245,158,11,.12)";
      mToast.style.color = "#92400e";
      mToast.textContent = "⚠️ Ya tienes una solicitud para esta materia (" + existing.estado.replace("_", " ") + ").";
    }

    if (modal) modal.classList.add("open");
  }

  function closeModal() {
    if (modal) modal.classList.remove("open");
    currentModalRow = null;
  }

  var btnCancelHab = document.getElementById("btnCancelHab");
  if (btnCancelHab) btnCancelHab.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }

  var btnSendHab = document.getElementById("btnSendHab");
  if (btnSendHab) {
    btnSendHab.addEventListener("click", function () {
      if (!habMotivo || !mToast) return;

      if (!habMotivo.value.trim()) {
        mToast.style.display = "block";
        mToast.style.background = "rgba(239,68,68,.12)";
        mToast.style.color = "#7f1d1d";
        mToast.textContent = "⚠️ Debes escribir un motivo para la solicitud.";
        return;
      }

      if (!currentModalRow) return;

      var existing = hasHabForCod(currentModalRow.cod);
      if (existing) {
        mToast.style.display = "block";
        mToast.style.background = "rgba(239,68,68,.12)";
        mToast.style.color = "#7f1d1d";
        mToast.textContent = "❌ Ya existe una solicitud para " + currentModalRow.cod + ".";
        return;
      }

      var def = definitiva(currentModalRow.n1, currentModalRow.n2, currentModalRow.n3);

      // Si está en curso, no aplica habilitación
      if (def === null) {
        mToast.style.display = "block";
        mToast.style.background = "rgba(245,158,11,.12)";
        mToast.style.color = "#92400e";
        mToast.textContent = "⚠️ Esta materia está en curso (sin notas). No aplica habilitación aún.";
        return;
      }

      var ok = SEA.addHabilitacion({
        cod: currentModalRow.cod,
        asig: currentModalRow.asig,
        docente: currentModalRow.docente,
        definitiva: def,
        motivo: habMotivo.value.trim()
      });

      if (ok) {
        mToast.style.display = "block";
        mToast.style.background = "rgba(34,197,94,.12)";
        mToast.style.color = "#166534";
        mToast.textContent = "✅ Solicitud enviada exitosamente. Recibirás respuesta en breve.";

        setTimeout(function () {
          closeModal();
          render();
          renderHabilitaciones();
        }, 1200);
      } else {
        mToast.style.display = "block";
        mToast.style.background = "rgba(239,68,68,.12)";
        mToast.style.color = "#7f1d1d";
        mToast.textContent = "❌ Ya existe una solicitud para esta materia.";
      }
    });
  }

  /* ══════════════════════════════════════════
     RENDER NOTAS
  ══════════════════════════════════════════ */
  function render() {
    if (!tbody) return;

    // 1) si no hay nada, seed demo (solo si no hay matrícula)
    seedNotasDemoIfEmpty();

    // 2) sincroniza lo matriculado a notas (para que aparezcan materias)
    syncMatriculaToNotas();

    // 3) lee todo
    var all = getNotas();

    tbody.innerHTML = "";

    var stats = calcStats(all);
    var habs = SEA.getHabilitaciones();

    if (promedioEl) {
      if (stats.promedio === null) {
        promedioEl.innerHTML =
          '<span style="display:inline-block;padding:6px 14px;border-radius:999px;font-weight:950;font-size:18px;background:rgba(100,116,139,.14);color:#334155;">—</span>';
      } else {
        var pc = noteColor(stats.promedio);
        promedioEl.innerHTML =
          '<span style="display:inline-block;padding:6px 14px;border-radius:999px;font-weight:950;font-size:18px;background:' + pc.bg + ';color:' + pc.tx + ';">' +
          stats.promedio.toFixed(2) + "</span>";
      }
    }

    if (countTotalEl) countTotalEl.textContent = stats.total;
    if (totalCrEl) totalCrEl.textContent = stats.totalCr;
    if (countHabsEl) countHabsEl.textContent = habs.length;
    if (countLabel) countLabel.textContent = all.length + " materias";

    for (var i = 0; i < all.length; i++) {
      var r = all[i];
      var def = definitiva(r.n1, r.n2, r.n3);

      var needsHab = (def !== null && def < 3.0);
      var existingHab = hasHabForCod(r.cod);

      var habCell = "";
      if (needsHab) {
        if (existingHab) {
          var statusLabels = {
            "pendiente": "⏳ Enviada",
            "en_revision": "🔍 En revisión",
            "aprobada": "✅ Aprobada",
            "rechazada": "❌ Rechazada"
          };
          habCell = '<span class="btnSent">' + (statusLabels[existingHab.estado] || existingHab.estado) + "</span>";
        } else {
          habCell = '<button class="btnPrimary btnHab" type="button">Solicitar</button>';
        }
      } else {
        habCell = '<span style="color:#64748B;font-weight:800;font-size:12px;">No aplica</span>';
      }

      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td><strong>" + (r.asig || "—") + "</strong></td>" +
        '<td><span class="codeTag">' + (r.cod || "—") + "</span></td>" +
        '<td class="num">' + (r.credits || "—") + "</td>" +
        "<td>" + (r.docente || "—") + "</td>" +
        '<td class="num">' + miniNote(r.n1) + "</td>" +
        '<td class="num">' + miniNote(r.n2) + "</td>" +
        '<td class="num">' + miniNote(r.n3) + "</td>" +
        '<td class="num">' + noteBadge(def) + "</td>" +
        "<td>" + estadoBadge(def) + "</td>" +
        "<td>" + habCell + "</td>";

      var btnHab = tr.querySelector(".btnHab");
      if (btnHab) {
        (function (row) {
          btnHab.addEventListener("click", function () { openModal(row); });
        })(r);
      }

      tbody.appendChild(tr);
    }

    // Fila resumen (solo si hay al menos una nota real)
    var hasAnyGrade = false;
    for (var k = 0; k < all.length; k++) {
      if (definitiva(all[k].n1, all[k].n2, all[k].n3) !== null) { hasAnyGrade = true; break; }
    }

    if (all.length > 0 && hasAnyGrade) {
      var sumaTr = document.createElement("tr");
      sumaTr.className = "summaryRow";
      sumaTr.innerHTML =
        '<td colspan="4" style="text-align:right;"><strong>Promedio general del período →</strong></td>' +
        '<td class="num">' + calcAvgCorte(all, "n1") + "</td>" +
        '<td class="num">' + calcAvgCorte(all, "n2") + "</td>" +
        '<td class="num">' + calcAvgCorte(all, "n3") + "</td>" +
        '<td class="num">' + (stats.promedio === null ? "—" : noteBadge(stats.promedio)) + "</td>" +
        "<td colspan='2'></td>";
      tbody.appendChild(sumaTr);
    }
  }

  /* ══════════════════════════════════════════
     RENDER HABILITACIONES
  ══════════════════════════════════════════ */
  function renderHabilitaciones() {
    if (!habListEl || !habEmpty || !habCount || !habLegend) return;

    var habs = SEA.getHabilitaciones();
    habListEl.innerHTML = "";

    if (habs.length === 0) {
      habEmpty.style.display = "block";
      habLegend.style.display = "none";
      habCount.textContent = "0 solicitudes";
      return;
    }

    habEmpty.style.display = "none";
    habLegend.style.display = "flex";
    habCount.textContent = habs.length + " solicitud(es)";
    if (countHabsEl) countHabsEl.textContent = habs.length;

    var statusLabels = {
      "pendiente":    { text: "⏳ Pendiente",   cls: "pending" },
      "en_revision":  { text: "🔍 En revisión", cls: "review" },
      "aprobada":     { text: "✅ Aprobada",    cls: "approved" },
      "rechazada":    { text: "❌ Rechazada",   cls: "rejected" }
    };

    for (var i = habs.length - 1; i >= 0; i--) {
      var h = habs[i];
      var st = statusLabels[h.estado] || statusLabels["pendiente"];

      var item = document.createElement("div");
      item.className = "habItem";

      var step1 = "done";
      var step2 = h.estado === "pendiente" ? "active" : "done";
      var step3 = h.estado === "en_revision" ? "active" : (h.estado === "aprobada" || h.estado === "rechazada" ? "done" : "");
      var step4 = h.estado === "aprobada" ? "done" : (h.estado === "rechazada" ? "failed" : "");

      var timelineHTML =
        '<div class="habTimeline">' +
          '<div class="habTimeStep ' + step1 + '" title="Enviada"></div>' +
          '<div class="habTimeStep ' + step2 + '" title="Recibida"></div>' +
          '<div class="habTimeStep ' + step3 + '" title="En revisión"></div>' +
          '<div class="habTimeStep ' + step4 + '" title="Resuelta"></div>' +
        "</div>";

      var responseHTML = "";
      if (h.respuesta && h.estado !== "pendiente") {
        responseHTML =
          '<div class="habResponse ' + st.cls + '">' +
            '<div class="habResponseLabel">Respuesta de la universidad:</div>' +
            h.respuesta +
            (h.fechaRespuesta ? '<div class="habResponseDate">📅 ' + h.fechaRespuesta + "</div>" : "") +
          "</div>";
      }

      item.innerHTML =
        '<div class="habItemHeader">' +
          '<div class="habItemLeft">' +
            '<div class="habItemTitle"><span class="codeTag">' + h.cod + "</span> " + h.asig + "</div>" +
            '<div class="habItemMeta">📅 Solicitada: ' + h.fecha + " • 👤 " + h.docente + " • 📊 Definitiva: " + fmt(h.definitiva) + "</div>" +
          "</div>" +
          '<span class="habStatus ' + st.cls + '">' + st.text + "</span>" +
        "</div>" +
        timelineHTML +
        '<div class="habItemMotivo"><strong>Motivo:</strong> ' + h.motivo + "</div>" +
        responseHTML;

      habListEl.appendChild(item);
    }
  }

  /* ══════════════════════════════════════════
     REFRESH
  ══════════════════════════════════════════ */
  if (btnRefresh) {
    btnRefresh.addEventListener("click", function () {
      renderHabilitaciones();
      render();

      btnRefresh.textContent = "✅ Actualizado";
      btnRefresh.style.background = "rgba(34,197,94,.12)";
      btnRefresh.style.color = "#166534";
      btnRefresh.style.borderColor = "rgba(34,197,94,.22)";

      setTimeout(function () {
        btnRefresh.textContent = "🔄 Actualizar";
        btnRefresh.style.background = "";
        btnRefresh.style.color = "";
        btnRefresh.style.borderColor = "";
      }, 1500);
    });
  }

  // Auto-refresh (por si vuelves a matricula y regresas a notas)
  setInterval(function () {
    renderHabilitaciones();
    render();
  }, 5000);

  /* ══════════════════════════════════════════
     INIT
  ══════════════════════════════════════════ */
  render();
  renderHabilitaciones();
});