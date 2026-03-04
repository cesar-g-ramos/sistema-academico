document.addEventListener("DOMContentLoaded",function(){

SEA.init();

function getSolicitudes(){

try{
return JSON.parse(localStorage.getItem("sea_solicitudes")) || [];
}catch(e){
return [];
}

}

function saveSolicitudes(list){
localStorage.setItem("sea_solicitudes",JSON.stringify(list));
}

function render(){

var list=getSolicitudes();

var box=document.getElementById("solList");
var empty=document.getElementById("solEmpty");
var count=document.getElementById("solCount");

box.innerHTML="";

count.textContent=list.length+" solicitudes";

if(list.length===0){

empty.style.display="block";
return;

}

empty.style.display="none";

list.slice().reverse().forEach(function(s){

var div=document.createElement("div");

div.className="solItem";

var estadoClass="estadoPendiente";

if(s.estado==="Aprobada") estadoClass="estadoAprobado";
if(s.estado==="Rechazada") estadoClass="estadoRechazado";

div.innerHTML=

'<div class="solHead">'+
'<span>'+s.tipo+'</span>'+
'<span>'+s.fecha+'</span>'+
'</div>'+

'<div class="solBody">'+s.descripcion+'</div>'+

'<div class="solEstado '+estadoClass+'">'+s.estado+'</div>';

box.appendChild(div);

});

}

function enviar(){

var tipo=document.getElementById("tipoSolicitud").value;
var desc=document.getElementById("descripcionSolicitud").value.trim();

if(!desc) return;

var list=getSolicitudes();

var obj={
tipo:tipo,
descripcion:desc,
fecha:new Date().toLocaleString(),
estado:"Pendiente"
};

list.push(obj);

saveSolicitudes(list);

SEA.notify(
"Solicitud enviada",
"Tu solicitud fue enviada a coordinación.",
"info"
);

document.getElementById("descripcionSolicitud").value="";

render();

respuestaAuto();

}

function respuestaAuto(){

setTimeout(function(){

var list=getSolicitudes();

var last=list[list.length-1];

if(last.estado!=="Pendiente") return;

last.estado=Math.random()>0.5?"Aprobada":"Rechazada";

saveSolicitudes(list);

SEA.notify(
"Solicitud actualizada",
"Tu solicitud cambió de estado.",
"success"
);

render();

},7000);

}

document
.getElementById("btnEnviarSolicitud")
.addEventListener("click",enviar);

render();

});