(function () {
  "use strict";

  var msg = document.getElementById("msg");
  var captchaCheck = document.getElementById("captchaCheck");
  var btnLogin = document.getElementById("btnLogin");
  var email = document.getElementById("email");
  var password = document.getElementById("password");
  var togglePass = document.getElementById("togglePass");
  var forgot = document.getElementById("forgot");

  /* ═══════════════════════════════════
     FINGERPRINT ELEMENTS
  ═══════════════════════════════════ */
  var loginCard          = document.getElementById("loginCard");
  var fingerprintLogin   = document.getElementById("fingerprintLogin");
  var btnFingerprintLogin = document.getElementById("btnFingerprintLogin");
  var fingerprintScanCard = document.getElementById("fingerprintScanCard");
  var fpScanAnim         = document.getElementById("fpScanAnim");
  var fpScanTitle        = document.getElementById("fpScanTitle");
  var fpScanSub          = document.getElementById("fpScanSub");
  var fpProgress         = document.getElementById("fpProgress");
  var fpProgressFill     = document.getElementById("fpProgressFill");
  var fpProgressLabel    = document.getElementById("fpProgressLabel");
  var btnCancelFP        = document.getElementById("btnCancelFP");

  var registerFPBox      = document.getElementById("registerFingerprintBox");
  var btnRegisterFP      = document.getElementById("btnRegisterFingerprint");
  var btnSkipFP          = document.getElementById("btnSkipFingerprint");

  /* ═══════════════════════════════════
     DETECCIÓN DE DISPOSITIVO MÓVIL
  ═══════════════════════════════════ */
  function isMobileDevice() {
    /* Verificar por User Agent */
    var ua = navigator.userAgent || navigator.vendor || "";
    var mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet|Touch/i;
    if (mobileRegex.test(ua)) return true;

    /* Verificar por ancho de pantalla */
    if (window.innerWidth <= 1024 && ("ontouchstart" in window || navigator.maxTouchPoints > 0)) return true;

    /* Verificar por capacidad táctil + pantalla pequeña */
    if (navigator.maxTouchPoints > 0 && window.innerWidth <= 1024) return true;

    return false;
  }

  var IS_MOBILE = isMobileDevice();

  /* ═══════════════════════════════════
     FINGERPRINT STORAGE
  ═══════════════════════════════════ */
  function getFPData() {
    try { return JSON.parse(localStorage.getItem("sea_fingerprint")); } catch (e) { return null; }
  }
  function setFPData(data) {
    localStorage.setItem("sea_fingerprint", JSON.stringify(data));
  }
  function hasFP() {
    var d = getFPData();
    return d && d.registered === true;
  }

  /* ═══════════════════════════════════
     CHECK FINGERPRINT ON LOAD
     Solo mostrar en dispositivos móviles
  ═══════════════════════════════════ */
  function checkFingerprintOnLoad() {
    if (IS_MOBILE && hasFP()) {
      fingerprintLogin.style.display = "block";
    } else {
      fingerprintLogin.style.display = "none";
    }
  }

  checkFingerprintOnLoad();

  /* Recalcular al rotar pantalla */
  window.addEventListener("resize", function () {
    IS_MOBILE = isMobileDevice();
    checkFingerprintOnLoad();
  });

  /* ═══════════════════════════════════
     RESET DEMO: limpiar datos si cambia
     el correo (para pruebas)
  ═══════════════════════════════════ */
  function resetDemoData(newEmail) {
    var prevEmail = localStorage.getItem("sea_email");

    /* Si es el mismo correo, no resetear */
    if (prevEmail && prevEmail === newEmail) return;

    /* Si hay un correo previo y es diferente, RESET total */
    if (prevEmail && prevEmail !== newEmail) {
      /* Guardar solo la huella si es del mismo dispositivo */
      var fpBackup = localStorage.getItem("sea_fingerprint");

      /* Limpiar todo lo del sistema */
      var keysToRemove = [
        "sea_auth",
        "sea_email",
        "sea_user",
        "sea_matricula",
        "sea_matricula_confirmed",
        "sea_financiera",
        "sea_horario",
        "sea_notas",
        "sea_habilitaciones"
      ];

      for (var i = 0; i < keysToRemove.length; i++) {
        localStorage.removeItem(keysToRemove[i]);
      }

      /* Restaurar huella solo si el FP era del mismo dispositivo
         pero con correo diferente, eliminarla también */
      if (fpBackup) {
        try {
          var fpData = JSON.parse(fpBackup);
          if (fpData.email === newEmail) {
            localStorage.setItem("sea_fingerprint", fpBackup);
          } else {
            localStorage.removeItem("sea_fingerprint");
          }
        } catch (e) {
          localStorage.removeItem("sea_fingerprint");
        }
      }
    }
  }

  /* ═══════════════════════════════════
     MESSAGES
  ═══════════════════════════════════ */
  function showMessage(text, type) {
    type = type || "info";
    msg.className = "alert alert-" + type + " py-2 mt-3";
    msg.textContent = text;
    msg.classList.remove("d-none");
  }

  function hideMessage() { msg.classList.add("d-none"); }

  function updateButtonState() {
    var ok = email.value.trim().length > 3 && password.value.trim().length > 3 && captchaCheck.checked;
    btnLogin.disabled = !ok;
  }

  email.addEventListener("input", updateButtonState);
  password.addEventListener("input", updateButtonState);

  captchaCheck.addEventListener("change", function () {
    updateButtonState();
    if (captchaCheck.checked) {
      showMessage("✅ Verificación completada. Ya puedes iniciar sesión.", "success");
    } else { hideMessage(); }
  });

  togglePass.addEventListener("click", function () {
    var isHidden = password.type === "password";
    password.type = isHidden ? "text" : "password";
    togglePass.textContent = isHidden ? "🙈" : "👁";
  });

  forgot.addEventListener("click", function (e) {
    e.preventDefault();
    showMessage("Recuperación de contraseña (pendiente backend).", "secondary");
  });

  function nameFromEmail(mail) {
    var base = (mail.split("@")[0] || "estudiante").replace(/[._\-]+/g, " ");
    return base.split(" ").filter(Boolean).map(function (w) {
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    }).join(" ");
  }

  function buildDefaultUser(correo, nombre) {
    return {
      nombre: nombre,
      email: correo,
      foto: "",
      codigo: "2026" + String(Math.floor(Math.random() * 9000) + 1000),
      programa: "Ingeniería de Sistemas",
      facultad: "Facultad de Ingeniería",
      semestre: 5,
      jornada: "Diurna",
      periodo: "2026-1",
      readonly: {
        tipoDoc: "CC",
        identificacion: "100" + String(Math.floor(Math.random() * 9000000) + 1000000),
        fechaNac: "2003-03-15",
        paisNac: "Colombia",
        deptoNac: "Bolívar",
        ciudadNac: "Cartagena",
        nombre: nombre.split(" ").slice(0, 1).join(" "),
        apellido: nombre.split(" ").slice(1).join(" ") || "Estudiante"
      },
      editable: {
        sexo: "", estadoCivil: "", hijos: "", celular: "",
        paisRes: "", deptoRes: "", ciudadRes: "", barrio: "", direccion: ""
      }
    };
  }

  function seedNotas() {
    if (localStorage.getItem("sea_notas")) return;
    var notas = [
      { cod: "ISW-210", asig: "Ingeniería de Software II", credits: 3, docente: "Ing. Andrés Pardo", n1: 2.4, n2: 2.6, n3: 2.8 },
      { cod: "ED-220",  asig: "Estructuras de Datos",      credits: 3, docente: "Ing. Laura Mena",   n1: 3.8, n2: 3.4, n3: 3.6 },
      { cod: "BD-230",  asig: "Bases de Datos II",          credits: 3, docente: "Ing. Camilo Rivera", n1: 3.0, n2: 2.9, n3: 3.1 },
      { cod: "SO-240",  asig: "Sistemas Operativos",        credits: 3, docente: "Ing. Paola Díaz",   n1: 4.2, n2: 4.0, n3: 4.1 },
      { cod: "RD-250",  asig: "Redes I",                    credits: 3, docente: "Ing. Juan Cárdenas", n1: 2.1, n2: 2.3, n3: 2.0 }
    ];
    localStorage.setItem("sea_notas", JSON.stringify(notas));
  }

  /* ═══════════════════════════════════
     COMPLETE LOGIN FLOW
  ═══════════════════════════════════ */
  function completeLogin(correo, nombre, skipFPPrompt) {
    /* RESET si correo es diferente al anterior */
    resetDemoData(correo);

    localStorage.setItem("sea_auth", "1");
    localStorage.setItem("sea_email", correo);

    var existing = null;
    try { existing = JSON.parse(localStorage.getItem("sea_user")); } catch (ex) { existing = null; }
    if (!existing) {
      localStorage.setItem("sea_user", JSON.stringify(buildDefaultUser(correo, nombre)));
    }

    seedNotas();

    /* Solo ofrecer huella en dispositivos móviles */
    if (skipFPPrompt || hasFP() || !IS_MOBILE) {
      showMessage("✅ Iniciando sesión…", "success");
      setTimeout(function () { window.location.href = "dashboard.html"; }, 600);
    } else {
      /* Ofrecer registro de huella (solo móvil) */
      showMessage("✅ Login exitoso. ¿Deseas activar inicio con huella?", "success");
      btnLogin.style.display = "none";
      registerFPBox.style.display = "block";
    }
  }

  /* ═══════════════════════════════════
     REGISTER FINGERPRINT
  ═══════════════════════════════════ */
  btnRegisterFP.addEventListener("click", function () {
    registerFPBox.style.display = "none";
    loginCard.style.display = "none";
    fingerprintScanCard.style.display = "block";

    fpScanTitle.textContent = "Registrando huella";
    fpScanTitle.style.color = "";
    fpScanSub.textContent = "Coloca tu dedo en el sensor para registrar";
    fpScanSub.style.color = "";
    fpScanAnim.className = "fp-scan-animation scanning";
    fpProgress.style.display = "block";
    fpProgressFill.style.width = "0%";
    fpProgressFill.className = "fp-progress-fill";
    fpProgressLabel.textContent = "Capturando huella…";

    var steps = [
      { pct: 25, label: "Leyendo huella…", delay: 800 },
      { pct: 50, label: "Procesando datos biométricos…", delay: 1600 },
      { pct: 75, label: "Generando hash de seguridad…", delay: 2400 },
      { pct: 100, label: "Huella registrada", delay: 3200 }
    ];

    steps.forEach(function (step) {
      setTimeout(function () {
        fpProgressFill.style.width = step.pct + "%";
        fpProgressLabel.textContent = step.label;
      }, step.delay);
    });

    setTimeout(function () {
      fpScanAnim.className = "fp-scan-animation success";
      fpScanTitle.textContent = "✅ Huella registrada";
      fpScanTitle.style.color = "#166534";
      fpScanSub.textContent = "La próxima vez podrás iniciar sesión con tu huella";
      fpScanSub.style.color = "#166534";
      fpProgressFill.className = "fp-progress-fill success";
      fpProgressLabel.textContent = "Registro completado";

      var correo = localStorage.getItem("sea_email") || "";
      var hash = "FP-" + btoa(correo).slice(0, 20) + "-" + Date.now();
      setFPData({
        registered: true,
        email: correo,
        hash: hash,
        date: new Date().toISOString()
      });

      setTimeout(function () {
        window.location.href = "dashboard.html";
      }, 1200);
    }, 4000);
  });

  btnSkipFP.addEventListener("click", function () {
    showMessage("✅ Iniciando sesión…", "success");
    setTimeout(function () { window.location.href = "dashboard.html"; }, 600);
  });

  /* ═══════════════════════════════════
     FINGERPRINT LOGIN (RETURNING USER)
  ═══════════════════════════════════ */
  btnFingerprintLogin.addEventListener("click", function () {
    loginCard.style.display = "none";
    fingerprintScanCard.style.display = "block";

    fpScanTitle.textContent = "Coloca tu huella";
    fpScanTitle.style.color = "";
    fpScanSub.textContent = "Posiciona tu dedo en el sensor biométrico";
    fpScanSub.style.color = "";
    fpScanAnim.className = "fp-scan-animation scanning";
    fpProgress.style.display = "block";
    fpProgressFill.style.width = "0%";
    fpProgressFill.className = "fp-progress-fill";
    fpProgressLabel.textContent = "Esperando huella…";

    var verifySteps = [
      { pct: 30, label: "Leyendo huella…", delay: 700 },
      { pct: 60, label: "Comparando datos biométricos…", delay: 1400 },
      { pct: 90, label: "Verificando identidad…", delay: 2100 },
      { pct: 100, label: "Identidad confirmada", delay: 2800 }
    ];

    verifySteps.forEach(function (step) {
      setTimeout(function () {
        fpProgressFill.style.width = step.pct + "%";
        fpProgressLabel.textContent = step.label;
      }, step.delay);
    });

    setTimeout(function () {
      var fpData = getFPData();
      if (fpData && fpData.registered) {
        fpScanAnim.className = "fp-scan-animation success";
        fpScanTitle.textContent = "✅ Identidad verificada";
        fpScanTitle.style.color = "#166534";
        fpScanSub.textContent = "Bienvenido(a) de vuelta";
        fpScanSub.style.color = "#166534";
        fpProgressFill.className = "fp-progress-fill success";
        fpProgressLabel.textContent = "Acceso concedido";

        var correo = fpData.email || "";
        var nombre = nameFromEmail(correo);

        setTimeout(function () {
          completeLogin(correo, nombre, true);
        }, 800);
      } else {
        fpScanAnim.className = "fp-scan-animation error";
        fpScanTitle.textContent = "❌ Huella no reconocida";
        fpScanTitle.style.color = "#B91C1C";
        fpScanSub.textContent = "Intenta de nuevo o usa credenciales";
        fpScanSub.style.color = "#B91C1C";
        fpProgressLabel.textContent = "Verificación fallida";

        setTimeout(function () {
          fingerprintScanCard.style.display = "none";
          loginCard.style.display = "block";
          fpScanTitle.style.color = "";
          fpScanSub.style.color = "";
        }, 2000);
      }
    }, 3500);
  });

  btnCancelFP.addEventListener("click", function () {
    fingerprintScanCard.style.display = "none";
    loginCard.style.display = "block";
    fpScanAnim.className = "fp-scan-animation";
    fpProgress.style.display = "none";
    fpScanTitle.style.color = "";
    fpScanSub.style.color = "";
  });

  /* ═══════════════════════════════════
     NORMAL LOGIN FORM
  ═══════════════════════════════════ */
  document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!captchaCheck.checked) {
      showMessage("Debes completar el CAPTCHA antes de iniciar sesión.", "danger");
      return;
    }

    var correo = email.value.trim();
    var nombre = nameFromEmail(correo);

    completeLogin(correo, nombre, false);
  });
})();