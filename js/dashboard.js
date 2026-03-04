document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  var user = SEA.init();

  /* ══════════════════════════════════════════
     BIENVENIDA
  ══════════════════════════════════════════ */
  var welcomeEl = document.getElementById("welcomeTitle");
  if (welcomeEl) {
    var firstName = (user.nombre || "Estudiante").split(" ")[0];
    var hour = new Date().getHours();
    var saludo = "Hola";
    if (hour >= 5 && hour < 12)       saludo = "Buenos días";
    else if (hour >= 12 && hour < 18) saludo = "Buenas tardes";
    else                              saludo = "Buenas noches";
    welcomeEl.textContent = saludo + ", " + firstName + " 👋";
  }

  /* ══════════════════════════════════════════
     HELPERS
  ══════════════════════════════════════════ */
  var el = function (id) { return document.getElementById(id); };

  /* ══════════════════════════════════════════
     INFO ESTUDIANTE
  ══════════════════════════════════════════ */
  if (el("dashPrograma"))  el("dashPrograma").textContent  = user.programa  || "—";
  if (el("dashFacultad"))  el("dashFacultad").textContent  = user.facultad  || "—";
  if (el("dashSemestre"))  el("dashSemestre").textContent  = (user.semestre || "—") + "°";
  if (el("dashPeriodo"))   el("dashPeriodo").textContent   = user.periodo   || "—";
  if (el("dashCodigo"))    el("dashCodigo").textContent    = user.codigo    || "—";
  if (el("dashJornada"))   el("dashJornada").textContent   = user.jornada   || "—";

  /* ══════════════════════════════════════════
     MATRÍCULA ACADÉMICA
  ══════════════════════════════════════════ */
  var matricula = [];
  try { matricula = JSON.parse(localStorage.getItem("sea_matricula")) || []; } catch (e) { matricula = []; }
  var isAcadConfirmed = localStorage.getItem("sea_matricula_confirmed") === "1";

  var totalMaterias = matricula.length;
  var totalCreditos = 0;
  for (var i = 0; i < matricula.length; i++) totalCreditos += (matricula[i].credits || 0);

  if (el("dashMaterias")) {
    if (totalMaterias > 0) {
      el("dashMaterias").innerHTML = '<strong>' + totalMaterias + '</strong> materias';
    } else {
      el("dashMaterias").textContent = "Sin matrícula";
    }
  }

  if (el("dashCreditos")) {
    if (totalCreditos > 0) {
      el("dashCreditos").innerHTML = '<strong>' + totalCreditos + '</strong> créditos';
    } else {
      el("dashCreditos").textContent = "—";
    }
  }

  /* estado matrícula académica */
  if (el("dashMatEstado")) {
    if (isAcadConfirmed) {
      el("dashMatEstado").innerHTML = '<span class="badge-soft">✅ Confirmada</span>';
    } else if (totalMaterias > 0) {
      el("dashMatEstado").innerHTML = '<span class="badge-soft badge-warn">⏳ En selección (' + totalMaterias + ' materias)</span>';
    } else {
      el("dashMatEstado").innerHTML = '<span class="badge-soft badge-muted">Sin iniciar</span>';
    }
  }

  /* ══════════════════════════════════════════
     LISTA DE MATERIAS MATRICULADAS
  ══════════════════════════════════════════ */
  var materiasList = el("dashMateriasList");
  var materiasEmpty = el("dashMateriasEmpty");

  if (materiasList && materiasEmpty) {
    if (matricula.length === 0) {
      materiasEmpty.style.display = "block";
      materiasList.style.display = "none";
    } else {
      materiasEmpty.style.display = "none";
      materiasList.style.display = "block";
      materiasList.innerHTML = "";

      for (var m = 0; m < matricula.length; m++) {
        var item = document.createElement("div");
        item.className = "materia-item";
        item.innerHTML =
          '<div class="materia-left">' +
            '<span class="materia-code">' + (matricula[m].code || "—") + '</span>' +
            '<span class="materia-name">' + (matricula[m].name || "—") + '</span>' +
          '</div>' +
          '<span class="materia-cr">' + (matricula[m].credits || 0) + ' cr</span>';
        materiasList.appendChild(item);
      }
    }
  }

  /* ══════════════════════════════════════════
     PROMEDIO
  ══════════════════════════════════════════ */
  var notas = [];
  try { notas = JSON.parse(localStorage.getItem("sea_notas")) || []; } catch (e) { notas = []; }

  if (el("dashPromedio")) {
    if (notas.length > 0) {
      var suma = 0;
      for (var j = 0; j < notas.length; j++) {
        suma += ((Number(notas[j].n1) || 0) + (Number(notas[j].n2) || 0) + (Number(notas[j].n3) || 0)) / 3;
      }
      var prom = (suma / notas.length);
      var promColor = prom >= 3.5 ? "#166534" : (prom >= 3.0 ? "#92400e" : "#7f1d1d");
      var promBg    = prom >= 3.5 ? "rgba(34,197,94,.14)" : (prom >= 3.0 ? "rgba(245,158,11,.14)" : "rgba(239,68,68,.14)");
      el("dashPromedio").innerHTML =
        '<span style="display:inline-block;padding:5px 12px;border-radius:999px;font-weight:950;background:' + promBg + ';color:' + promColor + ';">' +
        prom.toFixed(2) + '</span>';
    } else {
      el("dashPromedio").textContent = "—";
    }
  }

  if (el("dashNotasCount")) {
    el("dashNotasCount").textContent = notas.length > 0 ? notas.length + " asignaturas con notas" : "Sin notas registradas";
  }

  /* ══════════════════════════════════════════
     RESUMEN FINANCIERO
  ══════════════════════════════════════════ */
  var finData = null;
  try { finData = JSON.parse(localStorage.getItem("sea_financiera")); } catch (e) { finData = null; }

  if (finData && finData.generada) {
    var pagado = 0;
    if (finData.pagos) {
      for (var k = 0; k < finData.pagos.length; k++) pagado += (finData.pagos[k].monto || 0);
    }
    var saldo = (finData.total || 0) - pagado;

    if (el("dashFinEstado")) {
      el("dashFinEstado").innerHTML = saldo <= 0
        ? '<span class="badge-soft">✅ Pagada</span>'
        : '<span class="badge-soft badge-warn">⏳ Pendiente</span>';
    }
    if (el("dashFinTotal"))   el("dashFinTotal").textContent   = SEA.money(finData.total);
    if (el("dashFinPagado"))  el("dashFinPagado").textContent  = SEA.money(pagado);
    if (el("dashFinSaldo"))   el("dashFinSaldo").textContent   = saldo <= 0 ? "$0" : SEA.money(saldo);
    if (el("dashFinCreditos")) {
      el("dashFinCreditos").textContent = (finData.creditosLiquidados || "—") + " créditos" +
        (finData.isEstimate ? " (estimado)" : "");
    }
    if (el("dashFinPagos"))   el("dashFinPagos").textContent   = (finData.pagos ? finData.pagos.length : 0) + " pago(s)";

  } else {
    if (el("dashFinEstado"))   el("dashFinEstado").textContent   = "No generada";
    if (el("dashFinTotal"))    el("dashFinTotal").textContent    = "—";
    if (el("dashFinPagado"))   el("dashFinPagado").textContent   = "—";
    if (el("dashFinSaldo"))    el("dashFinSaldo").textContent    = "—";
    if (el("dashFinCreditos")) el("dashFinCreditos").textContent = "—";
    if (el("dashFinPagos"))    el("dashFinPagos").textContent    = "—";
  }

  /* ══════════════════════════════════════════
     ACCESOS RÁPIDOS DINÁMICOS
  ══════════════════════════════════════════ */
  var quickBox = el("quickActions");
  if (quickBox) {
    quickBox.innerHTML = "";

    var actions = [];

    /* determinar qué accesos mostrar según estado */
    if (!finData || !finData.generada) {
      actions.push({ icon: "💳", label: "Generar liquidación financiera", href: "matricula_financiera.html", primary: true });
    } else {
      var saldoQ = (finData.total || 0) - (pagado || 0);
      if (saldoQ > 0) {
        actions.push({ icon: "💳", label: "Pagar matrícula financiera", href: "matricula_financiera.html", primary: true });
      } else if (!isAcadConfirmed) {
        actions.push({ icon: "📚", label: "Realizar matrícula académica", href: "matricula.html", primary: true });
      } else {
        actions.push({ icon: "📅", label: "Ver mi horario", href: "horario.html", primary: true });
      }
    }

    actions.push({ icon: "📊", label: "Ver notas", href: "notas.html", primary: false });
    actions.push({ icon: "👤", label: "Mi perfil", href: "perfil.html", primary: false });
    actions.push({ icon: "🧾", label: "Factura financiera", href: "matricula_financiera.html", primary: false });

    for (var q = 0; q < actions.length; q++) {
      var a = actions[q];
      var link = document.createElement("a");
      link.href = a.href;
      link.className = "quick-action" + (a.primary ? " primary" : "");
      link.innerHTML = '<span class="qa-icon">' + a.icon + '</span><span class="qa-label">' + a.label + '</span>';
      quickBox.appendChild(link);
    }
  }
});