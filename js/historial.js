document.addEventListener("DOMContentLoaded",function(){

SEA.init();

var historial=[

{
semestre:"2024-1",
materias:[
{cod:"AL-110",nombre:"Álgebra Lineal",cr:3,nota:3.8},
{cod:"CB-120",nombre:"Cálculo Multivariable",cr:4,nota:3.4},
{cod:"PB-130",nombre:"Probabilidad",cr:3,nota:3.7}
]
},

{
semestre:"2024-2",
materias:[
{cod:"ED-220",nombre:"Estructuras de Datos",cr:3,nota:3.2},
{cod:"BD-230",nombre:"Bases de Datos II",cr:3,nota:3.6},
{cod:"SO-240",nombre:"Sistemas Operativos",cr:3,nota:2.9}
]
},

{
semestre:"2025-1",
materias:[
{cod:"RD-250",nombre:"Redes I",cr:3,nota:3.9},
{cod:"ISW-210",nombre:"Ing Software II",cr:3,nota:3.4},
{cod:"PI-260",nombre:"Proyecto Integrador",cr:3,nota:4.2}
]
}

];

var box=document.getElementById("historialBox");

historial.forEach(function(s){

var card=document.createElement("div");

card.className="semestreCard";

var prom=0;
var credits=0;

var rows="";

s.materias.forEach(function(m){

prom+=m.nota;
credits+=m.cr;

rows+=
"<tr>"+
"<td>"+m.cod+"</td>"+
"<td>"+m.nombre+"</td>"+
"<td>"+m.cr+"</td>"+
"<td>"+m.nota.toFixed(2)+"</td>"+
"<td>"+(m.nota>=3?"<span class='aprobada'>Aprobada</span>":"<span class='reprobada'>Reprobada</span>")+"</td>"+
"</tr>";

});

prom=(prom/s.materias.length).toFixed(2);

card.innerHTML=

"<div class='semestreTitle'>Semestre "+s.semestre+"</div>"+

"<table class='histTable'>"+
"<thead>"+
"<tr>"+
"<th>Código</th>"+
"<th>Asignatura</th>"+
"<th>Créditos</th>"+
"<th>Nota</th>"+
"<th>Estado</th>"+
"</tr>"+
"</thead>"+
"<tbody>"+rows+"</tbody>"+
"</table>"+

"<div class='semestreStats'>"+
"<div>Promedio: "+prom+"</div>"+
"<div>Créditos: "+credits+"</div>"+
"</div>";

box.appendChild(card);

});

});