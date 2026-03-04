document.addEventListener("DOMContentLoaded", function(){

var user = SEA.init();

function getMensajes(){
try{
return JSON.parse(localStorage.getItem("sea_mensajes")) || [];
}catch(e){
return [];
}
}

function saveMensajes(list){
localStorage.setItem("sea_mensajes", JSON.stringify(list));
}

function render(){

var list = getMensajes();

var box = document.getElementById("msgList");
var empty = document.getElementById("msgEmpty");
var count = document.getElementById("msgCount");

box.innerHTML = "";

count.textContent = list.length + " mensajes";

if(list.length === 0){

empty.style.display="block";
return;

}

empty.style.display="none";

list.slice().reverse().forEach(function(m){

var div = document.createElement("div");

div.className = "msgItem";

var resp = m.respuesta ?
'<div class="msgResp">'+m.respuesta+'</div>' : '';

div.innerHTML =

'<div class="msgHead">'+
'<span>'+m.area+'</span>'+
'<span>'+m.fecha+'</span>'+
'</div>'+

'<div class="msgTitle">'+m.titulo+'</div>'+

'<div class="msgBody">'+m.mensaje+'</div>'+

resp;

box.appendChild(div);

});

}

function send(){

var area = document.getElementById("msgArea").value;
var titulo = document.getElementById("msgTitulo").value.trim();
var texto = document.getElementById("msgTexto").value.trim();

if(!titulo || !texto) return;

var list = getMensajes();

var obj = {
area: area,
titulo: titulo,
mensaje: texto,
fecha: new Date().toLocaleString(),
respuesta: null
};

list.push(obj);

saveMensajes(list);

SEA.notify(
"Mensaje enviado",
"Tu mensaje fue enviado a " + area,
"info"
);

render();

autoReply();

document.getElementById("msgTitulo").value="";
document.getElementById("msgTexto").value="";

}

function autoReply(){

setTimeout(function(){

var list = getMensajes();

if(list.length===0) return;

var last = list[list.length-1];

if(last.respuesta) return;

last.respuesta =
"Hemos recibido tu solicitud. Un asesor la revisará pronto.";

saveMensajes(list);

SEA.notify(
"Respuesta recibida",
"Has recibido respuesta a tu mensaje.",
"success"
);

render();

},6000);

}

document.getElementById("btnEnviar")
.addEventListener("click",send);

render();

});