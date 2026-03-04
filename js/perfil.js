document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* ── init global ── */
  SEA.init();

  /* ══════════════════════════════════
     USER
  ══════════════════════════════════ */
  function toast(el, text, ok) {
    if (ok === undefined) ok = true;
    el.style.display = "block";
    el.style.background = ok ? "rgba(34,197,94,.12)" : "rgba(239,68,68,.10)";
    el.style.color = ok ? "#166534" : "#7f1d1d";
    el.textContent = text;
    setTimeout(function () { el.style.display = "none"; }, 2200);
  }

  var user = SEA.getUser();

  /* ── refs perfil ── */
  var profileAvatar = document.getElementById("profileAvatar");
  var profileName = document.getElementById("profileName");
  var profileEmail = document.getElementById("profileEmail");

  function paintProfile() {
    var src = SEA.avatarSrc(user);
    profileAvatar.src = src;
    profileName.textContent = user.nombre;
    profileEmail.textContent = user.email;

    /* también actualizar topbar */
    SEA.mountTopbar();
  }

  function paintReadonly() {
    var r = user.readonly || {};
    document.getElementById("ro_tipoDoc").value = r.tipoDoc || "";
    document.getElementById("ro_identificacion").value = r.identificacion || "";
    document.getElementById("ro_fechaNac").value = r.fechaNac || "";
    document.getElementById("ro_paisNac").value = r.paisNac || "";
    document.getElementById("ro_deptoNac").value = r.deptoNac || "";
    document.getElementById("ro_ciudadNac").value = r.ciudadNac || "";
    document.getElementById("ro_nombre").value = r.nombre || "";
    document.getElementById("ro_apellido").value = r.apellido || "";
  }

  function paintEditable() {
    var e = user.editable || {};
    document.getElementById("ed_sexo").value = e.sexo || "";
    document.getElementById("ed_estadoCivil").value = e.estadoCivil || "";
    document.getElementById("ed_hijos").value = e.hijos || "";
    document.getElementById("ed_celular").value = e.celular || "";
    document.getElementById("ed_paisRes").value = e.paisRes || "";
    document.getElementById("ed_deptoRes").value = e.deptoRes || "";
    document.getElementById("ed_ciudadRes").value = e.ciudadRes || "";
    document.getElementById("ed_barrio").value = e.barrio || "";
    document.getElementById("ed_direccion").value = e.direccion || "";
  }

  paintProfile();
  paintReadonly();
  paintEditable();

  /* ══════════════════════════════════
     TABS
  ══════════════════════════════════ */
  var tabPerfil = document.getElementById("tabPerfil");
  var tabPass = document.getElementById("tabPass");
  var panelPerfil = document.getElementById("panelPerfil");
  var panelPass = document.getElementById("panelPass");

  tabPerfil.addEventListener("click", function () {
    tabPerfil.classList.add("active");
    tabPass.classList.remove("active");
    panelPerfil.style.display = "block";
    panelPass.style.display = "none";
  });

  tabPass.addEventListener("click", function () {
    tabPass.classList.add("active");
    tabPerfil.classList.remove("active");
    panelPass.style.display = "block";
    panelPerfil.style.display = "none";
  });

  /* ══════════════════════════════════
     PHOTO UPLOAD
  ══════════════════════════════════ */
  var btnPhoto = document.getElementById("btnPhoto");
  var photoInput = document.getElementById("photoInput");

  btnPhoto.addEventListener("click", function () { photoInput.click(); });

  photoInput.addEventListener("change", function () {
    var file = photoInput.files && photoInput.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function () {
      user.foto = reader.result;
      SEA.setUser(user);
      paintProfile();
    };
    reader.readAsDataURL(file);
  });

  /* ══════════════════════════════════
     UPDATE EDITABLE
  ══════════════════════════════════ */
  var msgPerfil = document.getElementById("msgPerfil");

  document.getElementById("btnActualizar").addEventListener("click", function () {
    user.editable = {
      sexo: document.getElementById("ed_sexo").value,
      estadoCivil: document.getElementById("ed_estadoCivil").value,
      hijos: document.getElementById("ed_hijos").value,
      celular: document.getElementById("ed_celular").value.trim(),
      paisRes: document.getElementById("ed_paisRes").value.trim(),
      deptoRes: document.getElementById("ed_deptoRes").value.trim(),
      ciudadRes: document.getElementById("ed_ciudadRes").value.trim(),
      barrio: document.getElementById("ed_barrio").value.trim(),
      direccion: document.getElementById("ed_direccion").value.trim()
    };
    SEA.setUser(user);
    toast(msgPerfil, "✅ Datos actualizados correctamente.", true);
  });

  document.getElementById("btnRevertir").addEventListener("click", function () {
    user = SEA.getUser();
    paintEditable();
    toast(msgPerfil, "↩ Cambios revertidos.", true);
  });

  /* ══════════════════════════════════
     PASSWORD
  ══════════════════════════════════ */
  var pw1 = document.getElementById("pw1");
  var pw2 = document.getElementById("pw2");
  var msgPass = document.getElementById("msgPass");

  function toggleEye(input) {
    input.type = input.type === "password" ? "text" : "password";
  }

  document.getElementById("eye1").addEventListener("click", function () { toggleEye(pw1); });
  document.getElementById("eye2").addEventListener("click", function () { toggleEye(pw2); });

  document.getElementById("btnGuardarPass").addEventListener("click", function () {
    var a = pw1.value.trim();
    var b = pw2.value.trim();

    if (a.length < 8) return toast(msgPass, "La contraseña debe tener mínimo 8 caracteres.", false);
    if (a !== b) return toast(msgPass, "Las contraseñas no coinciden.", false);

    pw1.value = "";
    pw2.value = "";
    toast(msgPass, "✅ Contraseña actualizada (demo).", true);
  });

  document.getElementById("btnLimpiarPass").addEventListener("click", function () {
    pw1.value = "";
    pw2.value = "";
    msgPass.style.display = "none";
  });

  document.getElementById("btnCancelarPass").addEventListener("click", function () {
    window.location.href = "dashboard.html";
  });
});