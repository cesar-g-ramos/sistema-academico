document.addEventListener("DOMContentLoaded",function(){

if(localStorage.getItem("sea_docente")!=="1"){
window.location.href="docente_login.html";
}

var materias=[
"ISW-210",
"ED-220",
"BD-230"
];

var select=document.getElementById("materiaSelect");

materias.forEach(function(m){

var op=document.createElement("option");
op.textContent=m;
select.appendChild(op);

});

renderTabla();

});

function renderTabla(){

var tbody=document.querySelector("#tablaNotas tbody");

tbody.innerHTML="";

var estudiantes=[
"Juan Pérez",
"Laura Gómez",
"Daniel Ruiz"
];

estudiantes.forEach(function(e){

var tr=document.createElement("tr");

tr.innerHTML=
"<td>"+e+"</td>"+
"<td><input type='number'></td>"+
"<td><input type='number'></td>"+
"<td><input type='number'></td>";

tbody.appendChild(tr);

});

}

function guardarNotas(){

var rows=document.querySelectorAll("#tablaNotas tbody tr");

var notas=[];

rows.forEach(function(r){

var tds=r.querySelectorAll("input");

notas.push({

cod:"ISW-210",
asig:"Ingeniería de Software II",
credits:3,
docente:"Docente",
n1:Number(tds[0].value),
n2:Number(tds[1].value),
n3:Number(tds[2].value)

});

});

localStorage.setItem("sea_notas",JSON.stringify(notas));

alert("Notas publicadas");

}

function logout(){

localStorage.removeItem("sea_docente");

window.location.href="docente_login.html";

}