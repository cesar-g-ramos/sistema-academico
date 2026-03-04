var SEA = (function () {

"use strict";

/* ══════════════════════════════════════════
   AUTH
══════════════════════════════════════════ */

function requireAuth(){

if(localStorage.getItem("sea_auth") !== "1"){
window.location.href = "index.html";
}

}

/* ══════════════════════════════════════════
   USER
══════════════════════════════════════════ */

function getUser(){

var u = null;

try{
u = JSON.parse(localStorage.getItem("sea_user"));
}catch(e){}

if(!u){

u = {
nombre:"Estudiante",
email: localStorage.getItem("sea_email") || "correo@universidad.edu",
foto:""
};

}

if(!u.codigo) u.codigo = "20260001";
if(!u.programa) u.programa = "Ingeniería de Sistemas";
if(!u.facultad) u.facultad = "Facultad de Ingeniería";
if(!u.semestre) u.semestre = 5;
if(!u.jornada) u.jornada = "Diurna";
if(!u.periodo) u.periodo = "2026-1";

return u;

}

function setUser(u){
localStorage.setItem("sea_user", JSON.stringify(u));
}

/* ══════════════════════════════════════════
   MONEY
══════════════════════════════════════════ */

function money(n){
return "$" + Number(n || 0).toLocaleString("es-CO");
}

/* ══════════════════════════════════════════
   AVATAR
══════════════════════════════════════════ */

function initialsAvatar(name,size){

size = size || 80;

var initials = (name || "E")
.trim()
.split(/\s+/)
.slice(0,2)
.map(function(w){
return w[0].toUpperCase();
})
.join("");

var fontSize = Math.round(size*0.34);
var rx = Math.round(size*0.28);

var svg =
'<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'">'+
'<defs>'+
'<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'+
'<stop offset="0" stop-color="#0B2A55"/>'+
'<stop offset="1" stop-color="#1D4ED8"/>'+
'</linearGradient>'+
'</defs>'+
'<rect width="'+size+'" height="'+size+'" rx="'+rx+'" fill="url(#g)"/>'+
'<text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Inter" font-size="'+fontSize+'" font-weight="900" fill="#fff">'+
initials+
'</text>'+
'</svg>';

return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);

}

function avatarSrc(user){

if(user.foto && user.foto.length > 20){
return user.foto;
}

return initialsAvatar(user.nombre);

}

/* ══════════════════════════════════════════
   TOPBAR
══════════════════════════════════════════ */

function mountTopbar(){

var user = getUser();
var src = avatarSrc(user);

var el = function(id){
return document.getElementById(id);
};

if(el("userAvatarTop")) el("userAvatarTop").src = src;
if(el("userNameTop")) el("userNameTop").textContent = user.nombre;
if(el("userEmailTop")) el("userEmailTop").textContent = user.email;

if(el("userAvatarMini")) el("userAvatarMini").src = src;
if(el("userNameMini")) el("userNameMini").textContent = user.nombre;
if(el("userEmailMini")) el("userEmailMini").textContent = user.email;

return user;

}

/* ══════════════════════════════════════════
   DROPDOWN
══════════════════════════════════════════ */

function mountDropdown(){

var userBtn = document.getElementById("userBtn");
var userMenu = document.getElementById("userMenu");

if(!userBtn || !userMenu) return;

function close(){

userMenu.setAttribute("aria-hidden","true");
userBtn.setAttribute("aria-expanded","false");

}

userBtn.addEventListener("click",function(e){

e.stopPropagation();

var hidden =
userMenu.getAttribute("aria-hidden") === "true";

userMenu.setAttribute("aria-hidden", String(!hidden));
userBtn.setAttribute("aria-expanded", String(hidden));

});

document.addEventListener("click",close);

}

/* ══════════════════════════════════════════
   SIDEBAR
══════════════════════════════════════════ */

function mountFolders(){

document.querySelectorAll("[data-folder]")
.forEach(function(folder){

var btn = folder.querySelector("button");

if(!btn) return;

btn.addEventListener("click",function(){

folder.classList.toggle("open");

});

});

}

/* ══════════════════════════════════════════
   SIGN OUT
══════════════════════════════════════════ */

function signOut(){

localStorage.removeItem("sea_auth");

window.location.href = "index.html";

}

function mountSignOut(){

["logoutBtnSide","logoutBtnTop"]
.forEach(function(id){

var btn = document.getElementById(id);

if(btn) btn.addEventListener("click",signOut);

});

}

/* ══════════════════════════════════════════
   NOTIFY
══════════════════════════════════════════ */

function notify(titulo,mensaje,tipo){

if(window.SEA_NOTIFY){

window.SEA_NOTIFY(titulo,mensaje,tipo);

}

}

/* ══════════════════════════════════════════
   ALERTAS INTELIGENTES
══════════════════════════════════════════ */

function checkSmartAlerts(){

try{

var eventos =
JSON.parse(localStorage.getItem("sea_cal_events")) || [];

var today = new Date();

eventos.forEach(function(ev){

var d = new Date(ev.fecha);

var diff =
Math.ceil((d - today) / (1000*60*60*24));

if(diff === 1){

notify(
"Evento mañana",
"Recordatorio: " + ev.titulo + " es mañana.",
"warning"
);

}

});

}catch(e){}

}

/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */

function init(){

requireAuth();

var user = mountTopbar();

mountDropdown();
mountFolders();
mountSignOut();

checkSmartAlerts();

return user;

}

return {

requireAuth: requireAuth,

getUser: getUser,
setUser: setUser,

money: money,

initialsAvatar: initialsAvatar,
avatarSrc: avatarSrc,

mountTopbar: mountTopbar,
mountDropdown: mountDropdown,
mountFolders: mountFolders,

signOut: signOut,
mountSignOut: mountSignOut,

notify: notify,

init: init

};

})();