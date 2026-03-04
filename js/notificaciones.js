document.addEventListener("DOMContentLoaded", function(){

function getNotificaciones(){
  try{
    return JSON.parse(localStorage.getItem("sea_notificaciones")) || [];
  }catch(e){
    return [];
  }
}

function saveNotificaciones(list){
  localStorage.setItem("sea_notificaciones", JSON.stringify(list));
}

function addNotificacion(titulo, mensaje, tipo){

  var list = getNotificaciones();

  list.unshift({
    id:"N-" + Date.now(),
    titulo: titulo,
    mensaje: mensaje,
    tipo: tipo || "info",
    fecha: new Date().toLocaleString(),
    leida:false
  });

  saveNotificaciones(list);

  renderNotificaciones();
}

function markAsRead(id){

  var list = getNotificaciones();

  list.forEach(function(n){

    if(n.id === id){
      n.leida = true;
    }

  });

  saveNotificaciones(list);

  renderNotificaciones();
}

function renderNotificaciones(){

  var list = getNotificaciones();

  var box = document.getElementById("notifList");
  var count = document.getElementById("notifCount");

  if(!box) return;

  box.innerHTML = "";

  var unread = list.filter(function(n){
    return !n.leida
  }).length;

  if(count){
    count.textContent = unread;
    count.style.display = unread > 0 ? "inline-flex" : "none";
  }

  if(list.length === 0){

    box.innerHTML =
    '<div class="notifEmpty">No hay notificaciones</div>';

    return;
  }

  list.slice(0,20).forEach(function(n){

    var item = document.createElement("div");

    item.className =
    "notifItem " + (n.leida ? "" : "unread");

    item.innerHTML =
    '<div class="notifTitle">'+n.titulo+'</div>'+
    '<div class="notifMsg">'+n.mensaje+'</div>'+
    '<div class="notifDate">'+n.fecha+'</div>';

    item.addEventListener("click",function(){
      markAsRead(n.id);
    });

    box.appendChild(item);

  });

}

renderNotificaciones();

window.SEA_NOTIFY = addNotificacion;

});