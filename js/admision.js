document.addEventListener("DOMContentLoaded",function(){

render();

});

function getAspirantes(){

try{
return JSON.parse(localStorage.getItem("sea_aspirantes")) || [];
}catch(e){
return [];
}

}

function saveAspirantes(list){

localStorage.setItem("sea_aspirantes",JSON.stringify(list));

}

function postular(){

var nombre=document.getElementById("aspNombre").value.trim();
var email=document.getElementById("aspEmail").value.trim();
var programa=document.getElementById("aspPrograma").value;

if(!nombre || !email) return;

var list=getAspirantes();

list.push({

nombre:nombre,
email:email,
programa:programa,
estado:"Pendiente"

});

saveAspirantes(list);

document.getElementById("aspNombre").value="";
document.getElementById("aspEmail").value="";

render();

}

function render(){

var list=getAspirantes();

var box=document.getElementById("aspirantesList");

box.innerHTML="";

list.forEach(function(a,i){

var div=document.createElement("div");

div.className="aspItem";

div.innerHTML=

"<strong>"+a.nombre+"</strong><br>"+
a.programa+"<br>"+
"<span>"+a.estado+"</span><br>"+

"<button onclick='aprobar("+i+")'>Aprobar</button>"+
"<button onclick='rechazar("+i+")'>Rechazar</button>";

box.appendChild(div);

});

}

function aprobar(i){

var list=getAspirantes();

list[i].estado="Aprobado";

saveAspirantes(list);

render();

}

function rechazar(i){

var list=getAspirantes();

list[i].estado="Rechazado";

saveAspirantes(list);

render();

}

document
.getElementById("btnPostular")
.addEventListener("click",postular);