document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  var user = SEA.init();

  /* ══════════════════════════════════════════
     HELPERS
  ══════════════════════════════════════════ */
  var alertBox = document.getElementById("alertBox");
  function showAlert(t, type) {
    alertBox.hidden = false;
    alertBox.className = "alertx " + (type || "good");
    alertBox.innerHTML = t;
    setTimeout(function () { alertBox.hidden = true; }, 6000);
  }

  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function nowFull() {
    var d = new Date();
    return today() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function certCode() {
    return "CERT-" + Date.now().toString(36).toUpperCase() + "-" + String(Math.floor(Math.random() * 9000) + 1000);
  }

  function getNotas() {
    try { return JSON.parse(localStorage.getItem("sea_notas")) || []; } catch (e) { return []; }
  }

  function getMatricula() {
    try { return JSON.parse(localStorage.getItem("sea_matricula")) || []; } catch (e) { return []; }
  }

  function isMatriculaConfirmed() {
    return localStorage.getItem("sea_matricula_confirmed") === "1";
  }

  function definitiva(n1, n2, n3) {
    return Math.round(((Number(n1) || 0) + (Number(n2) || 0) + (Number(n3) || 0)) / 3 * 10) / 10;
  }

  function fmt(n) {
    return Number(n).toFixed(1);
  }

  /* ══════════════════════════════════════════
     HISTORIAL
  ══════════════════════════════════════════ */
  function getHistorial() {
    try { return JSON.parse(localStorage.getItem("sea_certificados")) || []; } catch (e) { return []; }
  }

  function saveHistorial(list) {
    localStorage.setItem("sea_certificados", JSON.stringify(list));
  }

  function addToHistorial(tipo, code, icon) {
    var list = getHistorial();
    list.push({
      tipo: tipo,
      code: code,
      icon: icon,
      fecha: nowFull()
    });
    saveHistorial(list);
    renderHistorial();
  }

  var certHistList = document.getElementById("certHistList");
  var certHistEmpty = document.getElementById("certHistEmpty");
  var certHistCount = document.getElementById("certHistCount");

  function renderHistorial() {
    var list = getHistorial();
    certHistList.innerHTML = "";

    if (list.length === 0) {
      certHistEmpty.style.display = "block";
      certHistCount.textContent = "0 certificados";
      return;
    }

    certHistEmpty.style.display = "none";
    certHistCount.textContent = list.length + " certificado(s)";

    for (var i = list.length - 1; i >= 0; i--) {
      var c = list[i];
      var item = document.createElement("div");
      item.className = "certHistItem";
      item.innerHTML =
        '<div class="certHistLeft">' +
          '<span class="certHistIcon">' + c.icon + '</span>' +
          '<div>' +
            '<div class="certHistTitle">' + c.tipo + '</div>' +
            '<div class="certHistDate">📅 ' + c.fecha + '</div>' +
          '</div>' +
        '</div>' +
        '<span class="certHistCode">' + c.code + '</span>';
      certHistList.appendChild(item);
    }
  }

  /* ══════════════════════════════════════════
     ESTILOS COMUNES DEL CERTIFICADO
  ══════════════════════════════════════════ */
  function certStyles() {
    return '' +
      '@page{size:letter portrait;margin:20mm 25mm;}' +
      '*{box-sizing:border-box;}' +
      'body{font-family:Georgia,"Times New Roman",serif;margin:0;padding:40px 50px;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact;}' +
      '.cert-border{border:3px double #0B2A55;padding:40px;min-height:90vh;position:relative;}' +
      '.cert-corner{position:absolute;width:30px;height:30px;border:2px solid #C7A44A;}' +
      '.cert-corner.tl{top:8px;left:8px;border-right:none;border-bottom:none;}' +
      '.cert-corner.tr{top:8px;right:8px;border-left:none;border-bottom:none;}' +
      '.cert-corner.bl{bottom:8px;left:8px;border-right:none;border-top:none;}' +
      '.cert-corner.br{bottom:8px;right:8px;border-left:none;border-top:none;}' +
      '.cert-header{text-align:center;margin-bottom:30px;}' +
      '.cert-uni{font-size:18px;font-weight:bold;letter-spacing:2px;color:#0B2A55;margin:0;}' +
      '.cert-nit{font-size:10px;color:#666;margin-top:4px;}' +
      '.cert-line{width:120px;height:2px;background:linear-gradient(90deg,transparent,#C7A44A,transparent);margin:16px auto;}' +
      '.cert-type{font-size:22px;font-weight:bold;color:#0B2A55;letter-spacing:3px;text-transform:uppercase;margin:0;}' +
      '.cert-body{margin-top:30px;text-align:justify;line-height:1.8;font-size:13px;}' +
      '.cert-body p{margin:12px 0;}' +
      '.cert-name{font-size:18px;font-weight:bold;color:#0B2A55;text-decoration:underline;text-underline-offset:4px;}' +
      '.cert-bold{font-weight:bold;color:#0B2A55;}' +
      '.cert-table{width:100%;border-collapse:collapse;margin:16px 0;font-size:11px;}' +
      '.cert-table th,.cert-table td{padding:8px 10px;border:1px solid #bbb;text-align:left;}' +
      '.cert-table th{background:#e8ecf5;font-weight:bold;color:#0B2A55;}' +
      '.cert-table .num{text-align:right;}' +
      '.cert-total{background:#d4e3ff;font-weight:bold;font-size:12px;}' +
      '.cert-footer{margin-top:50px;display:flex;justify-content:space-between;align-items:flex-end;}' +
      '.cert-sign{text-align:center;width:200px;}' +
      '.cert-sign-line{width:180px;height:1px;background:#333;margin:0 auto 6px;}' +
      '.cert-sign-name{font-size:11px;font-weight:bold;}' +
      '.cert-sign-title{font-size:10px;color:#666;}' +
      '.cert-code{margin-top:30px;text-align:center;font-size:9px;color:#999;letter-spacing:1px;}' +
      '.cert-qr{margin-top:10px;text-align:center;}' +
      '.cert-qr svg{display:inline-block;}' +
      '.cert-stamp{position:absolute;bottom:120px;right:60px;width:100px;height:100px;border:3px solid rgba(29,78,216,.15);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:bold;color:rgba(29,78,216,.25);text-align:center;letter-spacing:1px;transform:rotate(-15deg);}' +
      '@media print{body{padding:0;}}'
    ;
  }

  /* ══════════════════════════════════════════
     QR CODE SVG (simplificado)
  ══════════════════════════════════════════ */
  function qrSVG(text) {
    var size = 80;
    var cells = 21;
    var cellSize = size / cells;
    var rects = '';

    for (var i = 0; i < cells; i++) {
      for (var j = 0; j < cells; j++) {
        var charCode = text.charCodeAt((i * cells + j) % text.length);
        var show = ((charCode * (i + 1) * (j + 1)) % 3) !== 0;

        /* corners siempre */
        if ((i < 7 && j < 7) || (i < 7 && j > 13) || (i > 13 && j < 7)) {
          var isEdge = i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4);
          if (i < 7 && j > 13) isEdge = i === 0 || i === 6 || j === 14 || j === 20 || (i >= 2 && i <= 4 && j >= 16 && j <= 18);
          if (i > 13 && j < 7) isEdge = i === 14 || i === 20 || j === 0 || j === 6 || (i >= 16 && i <= 18 && j >= 2 && j <= 4);
          show = isEdge;
        }

        if (show) {
          rects += '<rect x="' + (j * cellSize) + '" y="' + (i * cellSize) + '" width="' + cellSize + '" height="' + cellSize + '" fill="#0B2A55"/>';
        }
      }
    }

    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
      '<rect width="' + size + '" height="' + size + '" fill="#fff"/>' + rects + '</svg>';
  }

  /* ══════════════════════════════════════════
     CERTIFICADO DE ESTUDIO
  ══════════════════════════════════════════ */
  document.getElementById("btnCertEstudio").addEventListener("click", function () {
    var ro = user.readonly || {};
    var code = certCode();
    var fecha = today();

    var html = '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">' +
      '<title>Certificado de Estudio — ' + code + '</title>' +
      '<style>' + certStyles() + '</style></head><body>' +
      '<div class="cert-border">' +
        '<div class="cert-corner tl"></div><div class="cert-corner tr"></div>' +
        '<div class="cert-corner bl"></div><div class="cert-corner br"></div>' +

        '<div class="cert-header">' +
          '<p class="cert-uni">UNIVERSIDAD NACIONAL DEL SUROCCIDENTE</p>' +
          '<p class="cert-nit">NIT: 800.123.456-7 — Cartagena de Indias, Bolívar — Colombia</p>' +
          '<div class="cert-line"></div>' +
          '<p class="cert-type">Certificado de estudio</p>' +
        '</div>' +

        '<div class="cert-body">' +
          '<p>La Secretaría General de la <span class="cert-bold">Universidad Nacional del Suroccidente</span>, ' +
          'en uso de sus facultades legales y reglamentarias,</p>' +

          '<p style="text-align:center;font-size:16px;font-weight:bold;letter-spacing:3px;color:#0B2A55;margin:24px 0;">CERTIFICA QUE:</p>' +

          '<p><span class="cert-name">' + user.nombre + '</span>, ' +
          'identificado(a) con <span class="cert-bold">' + (ro.tipoDoc || "CC") + ' No. ' + (ro.identificacion || "—") + '</span>, ' +
          'con código estudiantil <span class="cert-bold">' + (user.codigo || "—") + '</span>, ' +
          'se encuentra debidamente matriculado(a) como estudiante activo(a) en el programa de ' +
          '<span class="cert-bold">' + (user.programa || "—") + '</span>, ' +
          'adscrito a la <span class="cert-bold">' + (user.facultad || "—") + '</span>, ' +
          'cursando el <span class="cert-bold">' + (user.semestre || "—") + '° semestre</span> ' +
          'en jornada <span class="cert-bold">' + (user.jornada || "—") + '</span>, ' +
          'durante el período académico <span class="cert-bold">' + (user.periodo || "—") + '</span>.</p>' +

          '<p>El presente certificado se expide a solicitud del interesado(a) en la ciudad de ' +
          'Cartagena de Indias, a los ' + new Date().getDate() + ' días del mes de ' +
          getMonthName(new Date().getMonth()) + ' de ' + new Date().getFullYear() + '.</p>' +
        '</div>' +

        '<div class="cert-footer">' +
          '<div class="cert-sign">' +
            '<div class="cert-sign-line"></div>' +
            '<div class="cert-sign-name">Dr. Carlos Alberto Méndez</div>' +
            '<div class="cert-sign-title">Secretario General</div>' +
          '</div>' +
          '<div class="cert-sign">' +
            '<div class="cert-sign-line"></div>' +
            '<div class="cert-sign-name">Dra. María Elena Vargas</div>' +
            '<div class="cert-sign-title">Rectora</div>' +
          '</div>' +
        '</div>' +

        '<div class="cert-stamp">UNIVERSIDAD<br>NACIONAL DEL<br>SUROCCIDENTE<br>★</div>' +

        '<div class="cert-code">Código de verificación: ' + code + ' — Fecha: ' + fecha + '</div>' +
        '<div class="cert-qr">' + qrSVG(code) + '</div>' +

      '</div></body></html>';

    openPrintWindow(html, "Certificado de Estudio", code, "🎓");
  });

  /* ══════════════════════════════════════════
     CERTIFICADO DE NOTAS
  ══════════════════════════════════════════ */
  document.getElementById("btnCertNotas").addEventListener("click", function () {
    var notas = getNotas();
    if (notas.length === 0) {
      showAlert("⚠️ No hay notas registradas para generar el certificado.", "warn");
      return;
    }

    var ro = user.readonly || {};
    var code = certCode();
    var fecha = today();

    var tableRows = '';
    var sumaTotal = 0;
    var totalCr = 0;

    for (var i = 0; i < notas.length; i++) {
      var def = definitiva(notas[i].n1, notas[i].n2, notas[i].n3);
      sumaTotal += def;
      totalCr += (notas[i].credits || 0);
      var estado = def >= 3.0 ? 'Aprobada' : 'Reprobada';

      tableRows +=
        '<tr>' +
          '<td>' + notas[i].cod + '</td>' +
          '<td>' + notas[i].asig + '</td>' +
          '<td class="num">' + (notas[i].credits || 0) + '</td>' +
          '<td class="num">' + fmt(notas[i].n1) + '</td>' +
          '<td class="num">' + fmt(notas[i].n2) + '</td>' +
          '<td class="num">' + fmt(notas[i].n3) + '</td>' +
          '<td class="num" style="font-weight:bold;">' + fmt(def) + '</td>' +
          '<td>' + estado + '</td>' +
        '</tr>';
    }

    var promedio = notas.length > 0 ? (sumaTotal / notas.length) : 0;

    tableRows +=
      '<tr class="cert-total">' +
        '<td colspan="2">PROMEDIO GENERAL</td>' +
        '<td class="num">' + totalCr + '</td>' +
        '<td colspan="4"></td>' +
        '<td class="num" style="font-size:14px;">' + promedio.toFixed(2) + '</td>' +
      '</tr>';

    var html = '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">' +
      '<title>Certificado de Notas — ' + code + '</title>' +
      '<style>' + certStyles() + '</style></head><body>' +
      '<div class="cert-border">' +
        '<div class="cert-corner tl"></div><div class="cert-corner tr"></div>' +
        '<div class="cert-corner bl"></div><div class="cert-corner br"></div>' +

        '<div class="cert-header">' +
          '<p class="cert-uni">UNIVERSIDAD NACIONAL DEL SUROCCIDENTE</p>' +
          '<p class="cert-nit">NIT: 800.123.456-7 — Cartagena de Indias, Bolívar</p>' +
          '<div class="cert-line"></div>' +
          '<p class="cert-type">Certificado de notas</p>' +
        '</div>' +

        '<div class="cert-body">' +
          '<p>Se certifica que <span class="cert-name">' + user.nombre + '</span>, ' +
          '<span class="cert-bold">' + (ro.tipoDoc || "CC") + ' No. ' + (ro.identificacion || "—") + '</span>, ' +
          'código <span class="cert-bold">' + (user.codigo || "—") + '</span>, ' +
          'estudiante de <span class="cert-bold">' + (user.programa || "—") + '</span>, ' +
          'registra las siguientes calificaciones en el período <span class="cert-bold">' + (user.periodo || "—") + '</span>:</p>' +

          '<table class="cert-table">' +
            '<thead><tr>' +
              '<th>Código</th><th>Asignatura</th><th class="num">Cr.</th>' +
              '<th class="num">C1</th><th class="num">C2</th><th class="num">C3</th>' +
              '<th class="num">Def.</th><th>Estado</th>' +
            '</tr></thead>' +
            '<tbody>' + tableRows + '</tbody>' +
          '</table>' +

          '<p>Certificado expedido en Cartagena de Indias, ' + new Date().getDate() + ' de ' +
          getMonthName(new Date().getMonth()) + ' de ' + new Date().getFullYear() + '.</p>' +
        '</div>' +

        '<div class="cert-footer">' +
          '<div class="cert-sign"><div class="cert-sign-line"></div><div class="cert-sign-name">Dr. Carlos Alberto Méndez</div><div class="cert-sign-title">Secretario General</div></div>' +
          '<div class="cert-sign"><div class="cert-sign-line"></div><div class="cert-sign-name">Ing. Roberto Sánchez</div><div class="cert-sign-title">Director de Programa</div></div>' +
        '</div>' +

        '<div class="cert-stamp">UNIVERSIDAD<br>NACIONAL DEL<br>SUROCCIDENTE<br>★</div>' +
        '<div class="cert-code">Código: ' + code + ' — ' + fecha + '</div>' +
        '<div class="cert-qr">' + qrSVG(code) + '</div>' +

      '</div></body></html>';

    openPrintWindow(html, "Certificado de Notas", code, "📊");
  });

  /* ══════════════════════════════════════════
     CONSTANCIA DE MATRÍCULA
  ══════════════════════════════════════════ */
  document.getElementById("btnCertMatricula").addEventListener("click", function () {
    var matricula = getMatricula();
    if (matricula.length === 0) {
      showAlert("⚠️ No hay materias matriculadas. Realiza tu matrícula académica primero.", "warn");
      return;
    }

    var ro = user.readonly || {};
    var code = certCode();
    var fecha = today();
    var confirmed = isMatriculaConfirmed();

    var totalCr = 0;
    var tableRows = '';
    for (var i = 0; i < matricula.length; i++) {
      totalCr += (matricula[i].credits || 0);
      tableRows +=
        '<tr>' +
          '<td>' + (matricula[i].code || "—") + '</td>' +
          '<td>' + (matricula[i].name || "—") + '</td>' +
          '<td class="num">' + (matricula[i].credits || 0) + '</td>' +
          '<td>' + (matricula[i].docente || "—") + '</td>' +
        '</tr>';
    }

    tableRows +=
      '<tr class="cert-total">' +
        '<td colspan="2">TOTAL</td>' +
        '<td class="num">' + totalCr + ' créditos</td>' +
        '<td>' + matricula.length + ' asignaturas</td>' +
      '</tr>';

    var estadoMat = confirmed ? "CONFIRMADA" : "EN SELECCIÓN";
    var estadoFin = SEA.isFinancialPaid() ? "AL DÍA" : "PENDIENTE";

    var html = '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">' +
      '<title>Constancia de Matrícula — ' + code + '</title>' +
      '<style>' + certStyles() + '</style></head><body>' +
      '<div class="cert-border">' +
        '<div class="cert-corner tl"></div><div class="cert-corner tr"></div>' +
        '<div class="cert-corner bl"></div><div class="cert-corner br"></div>' +

        '<div class="cert-header">' +
          '<p class="cert-uni">UNIVERSIDAD NACIONAL DEL SUROCCIDENTE</p>' +
          '<p class="cert-nit">NIT: 800.123.456-7 — Cartagena de Indias, Bolívar</p>' +
          '<div class="cert-line"></div>' +
          '<p class="cert-type">Constancia de matrícula</p>' +
        '</div>' +

        '<div class="cert-body">' +
          '<p>La oficina de Registro y Control Académico certifica que <span class="cert-name">' + user.nombre + '</span>, ' +
          '<span class="cert-bold">' + (ro.tipoDoc || "CC") + ' No. ' + (ro.identificacion || "—") + '</span>, ' +
          'código <span class="cert-bold">' + (user.codigo || "—") + '</span>, ' +
          'se encuentra matriculado(a) en las siguientes asignaturas para el período ' +
          '<span class="cert-bold">' + (user.periodo || "—") + '</span>:</p>' +

          '<table class="cert-table">' +
            '<thead><tr><th>Código</th><th>Asignatura</th><th class="num">Créditos</th><th>Docente</th></tr></thead>' +
            '<tbody>' + tableRows + '</tbody>' +
          '</table>' +

          '<p><span class="cert-bold">Estado matrícula académica:</span> ' + estadoMat + '</p>' +
          '<p><span class="cert-bold">Estado financiero:</span> ' + estadoFin + '</p>' +

          '<p>Expedido en Cartagena de Indias, ' + new Date().getDate() + ' de ' +
          getMonthName(new Date().getMonth()) + ' de ' + new Date().getFullYear() + '.</p>' +
        '</div>' +

        '<div class="cert-footer">' +
          '<div class="cert-sign"><div class="cert-sign-line"></div><div class="cert-sign-name">Dr. Carlos Alberto Méndez</div><div class="cert-sign-title">Secretario General</div></div>' +
          '<div class="cert-sign"><div class="cert-sign-line"></div><div class="cert-sign-name">Lic. Patricia Gómez</div><div class="cert-sign-title">Jefe de Registro Académico</div></div>' +
        '</div>' +

        '<div class="cert-stamp">UNIVERSIDAD<br>NACIONAL DEL<br>SUROCCIDENTE<br>★</div>' +
        '<div class="cert-code">Código: ' + code + ' — ' + fecha + '</div>' +
        '<div class="cert-qr">' + qrSVG(code) + '</div>' +

      '</div></body></html>';

    openPrintWindow(html, "Constancia de Matrícula", code, "📚");
  });

  /* ══════════════════════════════════════════
     CERTIFICADO DE CONDUCTA
  ══════════════════════════════════════════ */
  document.getElementById("btnCertConducta").addEventListener("click", function () {
    var ro = user.readonly || {};
    var code = certCode();
    var fecha = today();

    var html = '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">' +
      '<title>Certificado de Conducta — ' + code + '</title>' +
      '<style>' + certStyles() + '</style></head><body>' +
      '<div class="cert-border">' +
        '<div class="cert-corner tl"></div><div class="cert-corner tr"></div>' +
        '<div class="cert-corner bl"></div><div class="cert-corner br"></div>' +

        '<div class="cert-header">' +
          '<p class="cert-uni">UNIVERSIDAD NACIONAL DEL SUROCCIDENTE</p>' +
          '<p class="cert-nit">NIT: 800.123.456-7 — Cartagena de Indias, Bolívar</p>' +
          '<div class="cert-line"></div>' +
          '<p class="cert-type">Certificado de conducta</p>' +
        '</div>' +

        '<div class="cert-body">' +
          '<p>La Secretaría General y la Oficina de Bienestar Universitario de la ' +
          '<span class="cert-bold">Universidad Nacional del Suroccidente</span>,</p>' +

          '<p style="text-align:center;font-size:16px;font-weight:bold;letter-spacing:3px;color:#0B2A55;margin:24px 0;">CERTIFICAN QUE:</p>' +

          '<p><span class="cert-name">' + user.nombre + '</span>, ' +
          'identificado(a) con <span class="cert-bold">' + (ro.tipoDoc || "CC") + ' No. ' + (ro.identificacion || "—") + '</span>, ' +
          'código estudiantil <span class="cert-bold">' + (user.codigo || "—") + '</span>, ' +
          'estudiante del programa de <span class="cert-bold">' + (user.programa || "—") + '</span>, ' +
          '<span class="cert-bold">NO registra sanciones disciplinarias</span> vigentes en su historial académico ' +
          'ni procesos disciplinarios activos ante el Comité de Convivencia de la institución.</p>' +

          '<p>El estudiante ha mantenido una conducta acorde con los principios éticos y valores ' +
          'institucionales establecidos en el Reglamento Estudiantil.</p>' +

          '<p>Se expide el presente certificado a solicitud del interesado(a) en Cartagena de Indias, ' +
          'a los ' + new Date().getDate() + ' días del mes de ' +
          getMonthName(new Date().getMonth()) + ' de ' + new Date().getFullYear() + '.</p>' +
        '</div>' +

        '<div class="cert-footer">' +
          '<div class="cert-sign"><div class="cert-sign-line"></div><div class="cert-sign-name">Dr. Carlos Alberto Méndez</div><div class="cert-sign-title">Secretario General</div></div>' +
          '<div class="cert-sign"><div class="cert-sign-line"></div><div class="cert-sign-name">Ps. Diana Carolina Ríos</div><div class="cert-sign-title">Directora de Bienestar</div></div>' +
        '</div>' +

        '<div class="cert-stamp">UNIVERSIDAD<br>NACIONAL DEL<br>SUROCCIDENTE<br>★</div>' +
        '<div class="cert-code">Código: ' + code + ' — ' + fecha + '</div>' +
        '<div class="cert-qr">' + qrSVG(code) + '</div>' +

      '</div></body></html>';

    openPrintWindow(html, "Certificado de Conducta", code, "🏅");
  });

  /* ══════════════════════════════════════════
     ABRIR VENTANA DE IMPRESIÓN
  ══════════════════════════════════════════ */
  function openPrintWindow(html, tipo, code, icon) {
    var printWin = window.open("", "_blank", "width=800,height=950");
    if (!printWin) {
      showAlert("⚠️ Permite ventanas emergentes para generar el certificado.", "warn");
      return;
    }

    printWin.document.open();
    printWin.document.write(html);
    printWin.document.close();

    printWin.onload = function () {
      setTimeout(function () {
        printWin.focus();
        printWin.print();
      }, 500);
    };

    addToHistorial(tipo, code, icon);
    showAlert("✅ <strong>" + tipo + "</strong> generado exitosamente. Usa 'Guardar como PDF' en la ventana de impresión.", "good");
  }

  /* ══════════════════════════════════════════
     MES EN TEXTO
  ══════════════════════════════════════════ */
  function getMonthName(m) {
    var months = ["enero", "febrero", "marzo", "abril", "mayo", "junio",
      "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    return months[m] || "";
  }

  /* ══════════════════════════════════════════
     INIT
  ══════════════════════════════════════════ */
  renderHistorial();
});