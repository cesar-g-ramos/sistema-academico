document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  var user = SEA.init();

  /* ══════════════════════════════════════════
     COSTOS POR PROGRAMA
  ══════════════════════════════════════════ */
  var programCosts = {
    "Ingeniería de Sistemas":     { matricula: 250000, credito: 85000,  maxCr: 18 },
    "Ingeniería Civil":           { matricula: 280000, credito: 92000,  maxCr: 18 },
    "Derecho":                    { matricula: 230000, credito: 78000,  maxCr: 20 },
    "Medicina":                   { matricula: 420000, credito: 115000, maxCr: 22 },
    "Administración de Empresas": { matricula: 210000, credito: 72000,  maxCr: 18 },
    "Contaduría Pública":         { matricula: 200000, credito: 68000,  maxCr: 18 },
    "Psicología":                 { matricula: 240000, credito: 80000,  maxCr: 20 }
  };

  var fixedFees = [
    { concepto: "Seguro estudiantil",      valor: 45000 },
    { concepto: "Carnet estudiantil",      valor: 25000 },
    { concepto: "Sistemas y biblioteca",   valor: 55000 },
    { concepto: "Bienestar universitario", valor: 35000 }
  ];

  /* ══════════════════════════════════════════
     UTILIDADES
  ══════════════════════════════════════════ */
  function getFinData() {
    try { return JSON.parse(localStorage.getItem("sea_financiera")); } catch (e) { return null; }
  }
  function setFinData(d) { localStorage.setItem("sea_financiera", JSON.stringify(d)); }
  function money(n) { return "$" + Number(n || 0).toLocaleString("es-CO"); }
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function nowFull() {
    var d = new Date();
    return today() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  function calcPagado(fin) {
    var t = 0;
    if (fin.pagos) for (var i = 0; i < fin.pagos.length; i++) t += (fin.pagos[i].monto || 0);
    return t;
  }
  function calcSaldo(fin) { return (fin.total || 0) - calcPagado(fin); }

  /* ══════════════════════════════════════════
     DETECTAR CRÉDITOS MATRICULADOS
  ══════════════════════════════════════════ */
  function getEnrolledCredits() {
    var matricula = [];
    try { matricula = JSON.parse(localStorage.getItem("sea_matricula")) || []; } catch (e) { matricula = []; }
    if (!Array.isArray(matricula) || matricula.length === 0) return null;
    var total = 0;
    var materias = [];
    for (var i = 0; i < matricula.length; i++) {
      total += (matricula[i].credits || 0);
      materias.push({
        code: matricula[i].code || "—",
        name: matricula[i].name || "—",
        credits: matricula[i].credits || 0
      });
    }
    return { count: matricula.length, credits: total, materias: materias };
  }

  function isAcademicConfirmed() {
    return localStorage.getItem("sea_matricula_confirmed") === "1";
  }

  /* ══════════════════════════════════════════
     GENERAR / RECALCULAR LIQUIDACIÓN
  ══════════════════════════════════════════ */
  function generateLiquidation(forceRecalc) {
    var fin = getFinData();

    /* si ya existe y no forzamos recálculo, retornar */
    if (fin && fin.generada && !forceRecalc) return fin;

    var prog = user.programa || "Ingeniería de Sistemas";
    var costs = programCosts[prog] || programCosts["Ingeniería de Sistemas"];

    /* detectar créditos reales vs estimados */
    var enrolled = getEnrolledCredits();
    var creditCount, isEstimate;

    if (enrolled && enrolled.credits > 0) {
      creditCount = enrolled.credits;
      isEstimate = false;
    } else {
      creditCount = costs.maxCr;
      isEstimate = true;
    }

    var costoCreditos = creditCount * costs.credito;
    var totalFijos = 0;
    for (var i = 0; i < fixedFees.length; i++) totalFijos += fixedFees[i].valor;
    var total = costs.matricula + costoCreditos + totalFijos;

    /* conservar datos previos si es recálculo */
    var liqNum = (fin && fin.numLiquidacion)
      ? fin.numLiquidacion
      : "LIQ-" + (user.periodo || "2026-1").replace("-", "") + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    var refPago = (fin && fin.referenciaPago)
      ? fin.referenciaPago
      : (user.codigo || "20260001") + "-" + (user.periodo || "20261").replace("-", "");
    var fecha = (fin && fin.fecha) ? fin.fecha : today();
    var pagos = (fin && fin.pagos) ? fin.pagos : [];

    var limiteDate = new Date();
    limiteDate.setDate(limiteDate.getDate() + 30);
    var limiteFmt = limiteDate.getFullYear() + "-" + String(limiteDate.getMonth() + 1).padStart(2, "0") + "-" + String(limiteDate.getDate()).padStart(2, "0");
    var fechaLimite = (fin && fin.fechaLimite) ? fin.fechaLimite : limiteFmt;

    fin = {
      generada: true,
      numLiquidacion: liqNum,
      referenciaPago: refPago,
      fecha: fecha,
      fechaLimite: fechaLimite,
      programa: prog,
      facultad: user.facultad || "Facultad de Ingeniería",
      semestre: user.semestre || 5,
      periodo: user.periodo || "2026-1",
      jornada: user.jornada || "Diurna",
      codigoEstudiante: user.codigo || "20260001",
      costoMatricula: costs.matricula,
      costoPorCredito: costs.credito,
      maxCreditos: costs.maxCr,
      creditosLiquidados: creditCount,
      isEstimate: isEstimate,
      costoCreditos: costoCreditos,
      fijos: fixedFees.slice(),
      total: total,
      pagos: pagos,
      materias: enrolled ? enrolled.materias : []
    };

    setFinData(fin);
    return fin;
  }

  /* ══════════════════════════════════════════
     ALERT
  ══════════════════════════════════════════ */
  var alertBox = document.getElementById("alertBox");
  function showAlert(t, type) {
    alertBox.hidden = false;
    alertBox.className = "alertx " + (type || "warn");
    alertBox.innerHTML = t;
  }
  function hideAlert() { alertBox.hidden = true; }

  /* ══════════════════════════════════════════
     REFS
  ══════════════════════════════════════════ */
  var finEstado   = document.getElementById("finEstado");
  var finTotal    = document.getElementById("finTotal");
  var finSaldo    = document.getElementById("finSaldo");
  var finPeriodo  = document.getElementById("finPeriodo");
  var finFecha    = document.getElementById("finFecha");
  var finCreditos = document.getElementById("finCreditos");
  var studentInfo = document.getElementById("studentInfo");
  var tbodyDetalle = document.getElementById("tbodyDetalle");
  var footTotal   = document.getElementById("footTotal");

  var pagoMonto  = document.getElementById("pagoMonto");
  var pagoMetodo = document.getElementById("pagoMetodo");
  var pagoRef    = document.getElementById("pagoRef");
  var btnPagar   = document.getElementById("btnPagar");
  var pagoForm   = document.getElementById("pagoForm");
  var pagadoMsg  = document.getElementById("pagadoMsg");
  var pagosEmpty = document.getElementById("pagosEmpty");
  var pagosList  = document.getElementById("pagosList");
  var pagosCount = document.getElementById("pagosCount");

  var btnRecalc  = document.getElementById("btnRecalcular");

  /* ══════════════════════════════════════════
     RENDER INFO ESTUDIANTE
  ══════════════════════════════════════════ */
  function renderStudentInfo(fin) {
    var ro = user.readonly || {};
    var items = [
      { l: "Nombre completo",   v: user.nombre },
      { l: "Documento",         v: (ro.tipoDoc || "CC") + " " + (ro.identificacion || "—") },
      { l: "Código estudiantil", v: fin.codigoEstudiante },
      { l: "Programa",          v: fin.programa },
      { l: "Facultad",          v: fin.facultad },
      { l: "Semestre",          v: fin.semestre + "°" },
      { l: "Período",           v: fin.periodo },
      { l: "Jornada",           v: fin.jornada }
    ];
    studentInfo.innerHTML = "";
    for (var i = 0; i < items.length; i++) {
      var d = document.createElement("div");
      d.className = "infoItem";
      d.innerHTML = '<span class="infoLabel">' + items[i].l + '</span><span class="infoValue">' + items[i].v + '</span>';
      studentInfo.appendChild(d);
    }
    if (finPeriodo) finPeriodo.textContent = "Período " + fin.periodo;
  }

  /* ══════════════════════════════════════════
     RENDER DETALLE
  ══════════════════════════════════════════ */
  function renderDetalle(fin) {
    tbodyDetalle.innerHTML = "";

    function addRow(c, q, u, s) {
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + c + "</td><td class='num'>" + q + "</td><td class='num'>" + money(u) + "</td><td class='num'>" + money(s) + "</td>";
      tbodyDetalle.appendChild(tr);
    }

    addRow("Matrícula ordinaria", 1, fin.costoMatricula, fin.costoMatricula);

    var creditLabel = "Créditos académicos (" + fin.creditosLiquidados + " cr";
    if (fin.isEstimate) creditLabel += " — estimado";
    creditLabel += ")";
    addRow(creditLabel, fin.creditosLiquidados, fin.costoPorCredito, fin.costoCreditos);

    for (var i = 0; i < fin.fijos.length; i++) {
      addRow(fin.fijos[i].concepto, 1, fin.fijos[i].valor, fin.fijos[i].valor);
    }

    /* recalcular total real */
    var totalFijos = 0;
    for (var j = 0; j < fin.fijos.length; j++) totalFijos += fin.fijos[j].valor;
    var totalReal = fin.costoMatricula + fin.costoCreditos + totalFijos;
    if (fin.total !== totalReal) { fin.total = totalReal; setFinData(fin); }

    footTotal.textContent = money(totalReal);
  }

  /* ══════════════════════════════════════════
     RENDER PAGOS
  ══════════════════════════════════════════ */
  function renderPagos(fin) {
    pagosList.innerHTML = "";
    if (!fin.pagos || fin.pagos.length === 0) {
      pagosEmpty.style.display = "block";
      pagosCount.textContent = "0 pagos";
      return;
    }
    pagosEmpty.style.display = "none";
    pagosCount.textContent = fin.pagos.length + " pago(s)";
    for (var i = 0; i < fin.pagos.length; i++) {
      var p = fin.pagos[i];
      var d = document.createElement("div");
      d.className = "pagoItem";
      d.innerHTML =
        '<div class="pagoTop"><div class="pagoNum">Pago #' + (i + 1) + '</div><div class="pagoMonto">' + money(p.monto) + '</div></div>' +
        '<div class="pagoMeta">' + p.metodo + ' • ' + (p.referencia || "—") + ' • ' + p.fecha + '</div>';
      pagosList.appendChild(d);
    }
  }

  /* ══════════════════════════════════════════
     RENDER PRINCIPAL
  ══════════════════════════════════════════ */
  function render() {
    var fin = generateLiquidation();
    var saldo = calcSaldo(fin);
    var pagada = saldo <= 0;

    finEstado.innerHTML = pagada
      ? '<span style="color:#166534;font-weight:950;">✅ Pagada</span>'
      : '<span style="color:#92400e;font-weight:950;">⏳ Pendiente</span>';
    finTotal.textContent = money(fin.total);
    finSaldo.textContent = pagada ? "$0" : money(saldo);
    finFecha.textContent = "No. " + fin.numLiquidacion + " • " + fin.fecha;

    /* pill de créditos */
    if (finCreditos) {
      finCreditos.textContent = fin.creditosLiquidados + " cr" + (fin.isEstimate ? " (est.)" : "");
    }

    renderStudentInfo(fin);
    renderDetalle(fin);
    renderPagos(fin);

    /* mostrar nota de estimación */
    if (fin.isEstimate && !pagada) {
      showAlert(
        "ℹ️ La liquidación usa <strong>" + fin.maxCreditos + " créditos máximos</strong> (estimado). " +
        "Selecciona tus materias en <a href='matricula.html' style='color:inherit;font-weight:950;text-decoration:underline;'>Matrícula Académica</a> " +
        "y luego recalcula para obtener el valor real.",
        "warn"
      );
    }

    /* botón recalcular */
    if (btnRecalc) {
      var enrolled = getEnrolledCredits();
      if (enrolled && fin.creditosLiquidados !== enrolled.credits && !pagada) {
        btnRecalc.style.display = "inline-flex";
      } else {
        btnRecalc.style.display = "none";
      }
    }

    if (pagada) {
      pagoForm.style.display = "none";
      pagadoMsg.style.display = "block";
    } else {
      pagoForm.style.display = "block";
      pagadoMsg.style.display = "none";
      pagoMonto.max = saldo;
    }
  }

  /* ══════════════════════════════════════════
     RECALCULAR LIQUIDACIÓN
  ══════════════════════════════════════════ */
  if (btnRecalc) {
    btnRecalc.addEventListener("click", function () {
      hideAlert();
      var fin = getFinData();
      var saldo = calcSaldo(fin);
      if (saldo <= 0) {
        showAlert("La matrícula ya está pagada. No se puede recalcular.", "warn");
        return;
      }
      generateLiquidation(true);
      render();
      showAlert("✅ Liquidación recalculada con los créditos de tu selección académica.", "good");
    });
  }

  /* ══════════════════════════════════════════
     VALIDAR Y REALIZAR PAGO
  ══════════════════════════════════════════ */
  function validatePago() {
    btnPagar.disabled = !(Number(pagoMonto.value) >= 1000 && pagoMetodo.value);
  }
  pagoMonto.addEventListener("input", validatePago);
  pagoMetodo.addEventListener("change", validatePago);

  btnPagar.addEventListener("click", function () {
    hideAlert();
    var fin = getFinData();
    var saldo = calcSaldo(fin);
    var monto = Number(pagoMonto.value) || 0;
    var metodo = pagoMetodo.value;
    var ref = pagoRef.value.trim() || "Sin referencia";

    if (monto < 1000)  { showAlert("Monto mínimo $1.000.", "bad"); return; }
    if (monto > saldo) { showAlert("Excede el saldo (" + money(saldo) + ").", "bad"); return; }
    if (!metodo)       { showAlert("Selecciona método de pago.", "warn"); return; }

    if (!fin.pagos) fin.pagos = [];
    fin.pagos.push({ monto: monto, metodo: metodo, referencia: ref, fecha: nowFull() });
    setFinData(fin);

    pagoMonto.value = "";
    pagoMetodo.value = "";
    pagoRef.value = "";
    btnPagar.disabled = true;

    var ns = calcSaldo(fin);
    showAlert(
      ns <= 0
        ? "✅ ¡Matrícula financiera pagada! Ya puedes realizar tu matrícula académica."
        : "✅ Pago de " + money(monto) + " registrado exitosamente. Saldo restante: " + money(ns),
      "good"
    );
    render();
  });

  /* ══════════════════════════════════════════
     CÓDIGO DE BARRAS SVG
  ══════════════════════════════════════════ */
  function barcodeSVG(text, width, height) {
    width  = width  || 260;
    height = height || 45;
    var bars = "";
    var x = 8;

    var guard = [2, 1, 2, 1, 2, 3];
    for (var g = 0; g < guard.length; g++) {
      if (g % 2 === 0) bars += '<rect x="' + x + '" y="0" width="' + guard[g] + '" height="' + height + '" fill="#000"/>';
      x += guard[g];
    }

    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      var widths = [];
      for (var b = 0; b < 8; b++) widths.push(((code >> b) & 1) === 1 ? 2 : 1);
      for (var w = 0; w < widths.length; w++) {
        if (w % 2 === 0) bars += '<rect x="' + x + '" y="0" width="' + widths[w] + '" height="' + height + '" fill="#000"/>';
        x += widths[w];
      }
      x += 1;
    }

    var endG = [3, 1, 2, 1, 2, 2];
    for (var e = 0; e < endG.length; e++) {
      if (e % 2 === 0) bars += '<rect x="' + x + '" y="0" width="' + endG[e] + '" height="' + height + '" fill="#000"/>';
      x += endG[e];
    }

    var totalW = x + 8;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + totalW + ' ' + (height + 18) + '" width="' + width + '" style="display:block;margin:0 auto;">' +
      bars +
      '<text x="' + (totalW / 2) + '" y="' + (height + 14) + '" text-anchor="middle" font-family="Courier New,monospace" font-size="11" font-weight="bold" fill="#222">' + text + '</text>' +
      '</svg>';
  }

  /* ══════════════════════════════════════════
     GENERAR HTML DE FACTURA — TAMAÑO CARTA
  ══════════════════════════════════════════ */
  function buildInvoiceHTML() {
    var fin = getFinData();
    var ro = user.readonly || {};
    var saldo = calcSaldo(fin);
    var pagado = calcPagado(fin);
    var pagada = saldo <= 0;
    var barcodeRef = fin.referenciaPago || "0000000000";

    /* ─── Conceptos ─── */
    var conceptos = [];
    conceptos.push({ c: "Matrícula ordinaria", q: 1, u: fin.costoMatricula, s: fin.costoMatricula });
    conceptos.push({ c: "Créditos académicos (" + fin.creditosLiquidados + " cr × " + money(fin.costoPorCredito) + ")", q: fin.creditosLiquidados, u: fin.costoPorCredito, s: fin.costoCreditos });
    for (var f = 0; f < fin.fijos.length; f++) {
      conceptos.push({ c: fin.fijos[f].concepto, q: 1, u: fin.fijos[f].valor, s: fin.fijos[f].valor });
    }

    /* ═══════ FUNCIÓN TALÓN ═══════ */
    function buildTalon(titulo, showBarcode, compact) {
      var h = '';
      h += '<div class="talon">';

      /* sello PAGADO */
      if (pagada) {
        h += '<div class="sello">PAGADO</div>';
      }

      /* encabezado */
      h += '<div class="talon-head">';
      h += '  <div class="th-left">';
      h += '    <div class="th-uni">UNIVERSIDAD NACIONAL DEL SUROCCIDENTE</div>';
      h += '    <div class="th-nit">NIT: 800.123.456-7 — Cartagena de Indias, Bolívar</div>';
      h += '  </div>';
      h += '  <div class="th-right">';
      h += '    <div class="th-tipo">' + titulo + '</div>';
      h += '    <div class="th-num">No. ' + fin.numLiquidacion + '</div>';
      h += '  </div>';
      h += '</div>';

      /* título */
      h += '<div class="talon-title">';
      h += '  <strong>RECIBO DE MATRÍCULA — ' + fin.periodo + '</strong>';
      h += '  <span>Fecha: ' + fin.fecha + ' — Límite: ' + fin.fechaLimite + '</span>';
      h += '</div>';

      /* info estudiante */
      h += '<div class="talon-info">';
      h += '<table class="info-tbl">';
      h += '<tr>';
      h += '  <td class="lbl">Nombre</td><td class="val">' + user.nombre + '</td>';
      h += '  <td class="lbl">Documento</td><td class="val">' + (ro.tipoDoc || "CC") + " " + (ro.identificacion || "—") + '</td>';
      h += '</tr><tr>';
      h += '  <td class="lbl">Código</td><td class="val">' + fin.codigoEstudiante + '</td>';
      h += '  <td class="lbl">Programa</td><td class="val">' + fin.programa + '</td>';
      h += '</tr><tr>';
      h += '  <td class="lbl">Facultad</td><td class="val">' + fin.facultad + '</td>';
      h += '  <td class="lbl">Semestre</td><td class="val">' + fin.semestre + '° — ' + fin.jornada + '</td>';
      h += '</tr>';
      h += '</table>';
      h += '</div>';

      /* tabla conceptos */
      h += '<div class="talon-body">';
      h += '<table class="concept-tbl">';
      h += '<thead><tr><th class="al">Concepto</th><th class="ac">Cant.</th><th class="ar">V/Unit.</th><th class="ar">Subtotal</th></tr></thead>';
      h += '<tbody>';
      for (var cr = 0; cr < conceptos.length; cr++) {
        h += '<tr><td>' + conceptos[cr].c + '</td><td class="ac">' + conceptos[cr].q + '</td><td class="ar">' + money(conceptos[cr].u) + '</td><td class="ar">' + money(conceptos[cr].s) + '</td></tr>';
      }
      h += '</tbody>';
      h += '<tfoot><tr class="total-row"><td colspan="3">TOTAL A PAGAR</td><td class="ar">' + money(fin.total) + '</td></tr></tfoot>';
      h += '</table>';
      h += '</div>';

      /* pagos (si existen y no es compacto) */
      if (fin.pagos && fin.pagos.length > 0) {
        h += '<div class="talon-pagos">';
        h += '<div class="sec-title">PAGOS REALIZADOS</div>';
        h += '<table class="pago-tbl">';
        h += '<thead><tr><th>#</th><th>Fecha</th><th>Método</th><th>Ref.</th><th class="ar">Monto</th></tr></thead>';
        h += '<tbody>';
        for (var p = 0; p < fin.pagos.length; p++) {
          h += '<tr><td class="ac">' + (p + 1) + '</td><td>' + fin.pagos[p].fecha + '</td><td>' + fin.pagos[p].metodo + '</td><td>' + (fin.pagos[p].referencia || "—") + '</td><td class="ar bold">' + money(fin.pagos[p].monto) + '</td></tr>';
        }
        h += '</tbody>';
        h += '<tfoot>';
        h += '<tr><td colspan="4" class="ar bold">Total pagado</td><td class="ar bold">' + money(pagado) + '</td></tr>';
        h += '<tr><td colspan="4" class="ar bold">Saldo</td><td class="ar bold ' + (pagada ? 'green' : 'red') + '">' + money(saldo) + '</td></tr>';
        h += '</tfoot>';
        h += '</table>';
        h += '</div>';
      }

      /* código de barras */
      if (showBarcode) {
        h += '<div class="talon-barcode">';
        h += '  <div class="sec-title">REFERENCIA DE PAGO</div>';
        h += '  <div class="barcode-box">';
        h += barcodeSVG(barcodeRef, 240, 38);
        h += '  </div>';
        h += '  <div class="barcode-note">Bancos: Bancolombia · Davivienda · Banco de Bogotá · Banco Popular</div>';
        h += '</div>';
      }

      /* pie del talón */
      h += '<div class="talon-foot">Documento generado electrónicamente — No requiere firma · © 2026 Universidad Nacional del Suroccidente</div>';

      h += '</div>'; /* cierre .talon */
      return h;
    }

    /* ═══════ DOCUMENTO COMPLETO ═══════ */
    var html = '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">';
    html += '<title>Recibo de Matrícula — ' + fin.numLiquidacion + '</title>';
    html += '<style>';

    /* === ESTILOS DE LA FACTURA === */
    html += '@page{size:letter portrait;margin:10mm 12mm;}';
    html += '*{box-sizing:border-box;}';
    html += 'body{font-family:Arial,Helvetica,sans-serif;margin:0;padding:0;color:#111;font-size:8.5px;line-height:1.3;-webkit-print-color-adjust:exact;print-color-adjust:exact;max-width:680px;margin-left:auto;margin-right:auto;}';

    /* talon */
    html += '.talon{border:1.5px solid #333;margin-bottom:6px;position:relative;page-break-inside:avoid;}';
    html += '.sello{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-18deg);font-size:42px;font-weight:900;color:rgba(34,197,94,.15);border:6px solid rgba(34,197,94,.12);border-radius:16px;padding:6px 32px;letter-spacing:8px;pointer-events:none;z-index:2;}';

    /* head */
    html += '.talon-head{display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:#f5f5f5;border-bottom:1.5px solid #333;}';
    html += '.th-uni{font-size:11px;font-weight:900;letter-spacing:.5px;}';
    html += '.th-nit{font-size:7.5px;color:#555;margin-top:1px;}';
    html += '.th-right{text-align:right;}';
    html += '.th-tipo{font-size:8px;font-weight:900;background:#222;color:#fff;padding:3px 8px;border-radius:3px;display:inline-block;}';
    html += '.th-num{font-size:7.5px;color:#555;margin-top:2px;}';

    /* title */
    html += '.talon-title{text-align:center;padding:5px 10px;border-bottom:1px solid #ccc;background:#eef2ff;}';
    html += '.talon-title strong{font-size:9.5px;letter-spacing:1.5px;display:block;}';
    html += '.talon-title span{font-size:7px;color:#666;}';

    /* info */
    html += '.talon-info{padding:5px 10px;border-bottom:1px solid #ddd;}';
    html += '.info-tbl{width:100%;border-collapse:collapse;}';
    html += '.info-tbl td{padding:2px 6px;font-size:8px;border:1px solid #ddd;}';
    html += '.info-tbl .lbl{font-weight:900;color:#555;background:#f7f7f7;width:70px;}';
    html += '.info-tbl .val{font-weight:700;}';

    /* concepts */
    html += '.talon-body{padding:4px 10px;border-bottom:1px solid #ddd;}';
    html += '.concept-tbl{width:100%;border-collapse:collapse;}';
    html += '.concept-tbl th,.concept-tbl td{padding:3px 6px;font-size:8px;border:1px solid #bbb;}';
    html += '.concept-tbl thead th{background:#e8e8e8;font-weight:900;}';
    html += '.total-row{background:#d4e3ff;font-weight:900;font-size:10px;}';
    html += '.total-row td{padding:5px 6px;}';
    html += '.al{text-align:left;}.ac{text-align:center;}.ar{text-align:right;}';

    /* pagos */
    html += '.talon-pagos{padding:4px 10px;border-bottom:1px solid #ddd;}';
    html += '.pago-tbl{width:100%;border-collapse:collapse;}';
    html += '.pago-tbl th,.pago-tbl td{padding:2px 5px;font-size:7.5px;border:1px solid #bbb;}';
    html += '.pago-tbl thead th{background:#e8e8e8;}';
    html += '.sec-title{font-size:7.5px;font-weight:900;letter-spacing:.8px;color:#333;margin-bottom:3px;}';
    html += '.bold{font-weight:900;}';
    html += '.green{color:#166534;}.red{color:#991b1b;}';

    /* barcode */
    html += '.talon-barcode{padding:6px 10px;text-align:center;border-bottom:1px solid #ddd;}';
    html += '.barcode-box{display:inline-block;padding:6px 14px;border:1px dashed #aaa;border-radius:4px;background:#fafafa;margin:3px 0;}';
    html += '.barcode-note{font-size:7px;color:#888;margin-top:3px;}';

    /* foot */
    html += '.talon-foot{padding:4px 10px;text-align:center;font-size:7px;color:#888;background:#f8f8f8;}';

    /* cut line */
    html += '.cut{text-align:center;font-size:7px;color:#aaa;border-top:1.5px dashed #ccc;margin:2px 0 4px;padding-top:2px;}';

    /* print */
    html += '@media print{body{margin:0 auto;}}';

    html += '</style></head><body>';

    /* Talón 1: COPIA BANCO */
    html += buildTalon("COPIA BANCO", true, false);
    html += '<div class="cut">✂ Cortar aquí — Talón del estudiante ✂</div>';

    /* Talón 2: COPIA ESTUDIANTE */
    html += buildTalon("COPIA ESTUDIANTE", true, false);
    html += '<div class="cut">✂ Cortar aquí — Talón de la universidad ✂</div>';

    /* Talón 3: COPIA UNIVERSIDAD */
    html += buildTalon("COPIA UNIVERSIDAD", false, true);

    html += '</body></html>';
    return html;
  }

  /* ══════════════════════════════════════════
     GENERAR E IMPRIMIR FACTURA
  ══════════════════════════════════════════ */
  document.getElementById("btnGenFactura").addEventListener("click", function () {
    var invoiceHTML = buildInvoiceHTML();

    var printWin = window.open("", "_blank", "width=780,height=900");
    if (!printWin) {
      showAlert("⚠️ Permite ventanas emergentes para imprimir la factura.", "warn");
      return;
    }

    printWin.document.open();
    printWin.document.write(invoiceHTML);
    printWin.document.close();

    printWin.onload = function () {
      setTimeout(function () {
        printWin.focus();
        printWin.print();
      }, 500);
    };

    showAlert("🧾 Factura generada. Usa <strong>'Guardar como PDF'</strong> en la ventana de impresión para descargarla.", "good");
  });

  /* ══════════════════════════════════════════
     DESCARGAR RECIBO TXT
  ══════════════════════════════════════════ */
  document.getElementById("btnDescargarTxt").addEventListener("click", function () {
    var fin = getFinData();
    var ro = user.readonly || {};
    var saldo = calcSaldo(fin);
    var pagado = calcPagado(fin);
    var L = [];

    L.push("══════════════════════════════════════════════════════════════");
    L.push("        UNIVERSIDAD NACIONAL DEL SUROCCIDENTE");
    L.push("        NIT: 800.123.456-7");
    L.push("        Cartagena de Indias, Bolívar — Colombia");
    L.push("══════════════════════════════════════════════════════════════");
    L.push("        RECIBO DE MATRÍCULA");
    L.push("        No. " + fin.numLiquidacion);
    L.push("        Fecha: " + fin.fecha + " — Límite: " + fin.fechaLimite);
    L.push("");
    L.push("──────────────────────────────────────────────────────────────");
    L.push("  INFORMACIÓN DEL ESTUDIANTE");
    L.push("──────────────────────────────────────────────────────────────");
    L.push("  Nombre:     " + user.nombre);
    L.push("  Documento:  " + (ro.tipoDoc || "CC") + " " + (ro.identificacion || "—"));
    L.push("  Código:     " + fin.codigoEstudiante);
    L.push("  Programa:   " + fin.programa);
    L.push("  Facultad:   " + fin.facultad);
    L.push("  Semestre:   " + fin.semestre + "° — Jornada " + fin.jornada);
    L.push("  Período:    " + fin.periodo);
    L.push("");
    L.push("──────────────────────────────────────────────────────────────");
    L.push("  DETALLE DE LIQUIDACIÓN");
    L.push("──────────────────────────────────────────────────────────────");
    L.push("  Matrícula ordinaria                  " + money(fin.costoMatricula));

    var creditTxt = "  Créditos académicos (" + fin.creditosLiquidados + " cr)";
    if (fin.isEstimate) creditTxt += " [ESTIMADO]";
    while (creditTxt.length < 42) creditTxt += " ";
    L.push(creditTxt + money(fin.costoCreditos));

    for (var i = 0; i < fin.fijos.length; i++) {
      var pad = "  " + fin.fijos[i].concepto;
      while (pad.length < 42) pad += " ";
      L.push(pad + money(fin.fijos[i].valor));
    }
    L.push("  ──────────────────────────────────────────");
    L.push("  TOTAL                                    " + money(fin.total));
    L.push("");

    if (fin.materias && fin.materias.length > 0) {
      L.push("──────────────────────────────────────────────────────────────");
      L.push("  MATERIAS MATRICULADAS");
      L.push("──────────────────────────────────────────────────────────────");
      for (var m = 0; m < fin.materias.length; m++) {
        L.push("  " + fin.materias[m].code + "  " + fin.materias[m].name + "  (" + fin.materias[m].credits + " cr)");
      }
      L.push("");
    }

    if (fin.pagos && fin.pagos.length > 0) {
      L.push("──────────────────────────────────────────────────────────────");
      L.push("  PAGOS REALIZADOS");
      L.push("──────────────────────────────────────────────────────────────");
      for (var p = 0; p < fin.pagos.length; p++) {
        L.push("  #" + (p + 1) + " | " + money(fin.pagos[p].monto) + " | " + fin.pagos[p].metodo + " | " + fin.pagos[p].fecha);
      }
      L.push("  Total pagado:    " + money(pagado));
      L.push("  Saldo pendiente: " + money(saldo));
      L.push("");
    }

    L.push("──────────────────────────────────────────────────────────────");
    L.push("  REFERENCIA DE PAGO: " + fin.referenciaPago);
    L.push("  Bancos: Bancolombia, Davivienda, Banco de Bogotá");
    L.push("══════════════════════════════════════════════════════════════");
    L.push("  Documento generado electrónicamente. No requiere firma.");
    L.push("  © 2026 Universidad Nacional del Suroccidente");
    L.push("══════════════════════════════════════════════════════════════");

    var blob = new Blob([L.join("\n")], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "recibo_" + fin.numLiquidacion + ".txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showAlert("📥 Recibo TXT descargado exitosamente.", "good");
  });

  /* ══════════════════════════════════════════
     INIT
  ══════════════════════════════════════════ */
  render();
});