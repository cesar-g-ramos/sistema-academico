document.addEventListener("DOMContentLoaded",function(){

SEA.init();

var notas = [];

try{
notas = JSON.parse(localStorage.getItem("sea_notas")) || [];
}catch(e){}

var aprobadas = notas
.filter(n=>((n.n1+n.n2+n.n3)/3)>=3)
.map(n=>n.cod);

var pensum=[

{cod:"AL-110",nombre:"Álgebra Lineal",cr:3},
{cod:"CB-120",nombre:"Cálculo Multivariable",cr:4},
{cod:"PB-130",nombre:"Probabilidad",cr:3},
{cod:"ED-220",nombre:"Estructuras de Datos",cr:3},
{cod:"BD-230",nombre:"Bases de Datos II",cr:3},
{cod:"SO-240",nombre:"Sistemas Operativos",cr:3},
{cod:"RD-250",nombre:"Redes I",cr:3},
{cod:"ISW-210",nombre:"Ing Software II",cr:3},
{cod:"PI-260",nombre:"Proyecto Integrador",cr:3}

];

var grid=document.getElementById("pensumGrid");

var ok=0;
var totalCredits=0;
var okCredits=0;

pensum.forEach(function(m){

totalCredits+=m.cr;

var card=document.createElement("div");

card.className="materiaCard";

card.innerHTML=
'<div>'+m.nombre+'</div>'+
'<div class="materiaCodigo">'+m.cod+'</div>'+
'<div class="materiaCred">'+m.cr+' créditos</div>';

if(aprobadas.includes(m.cod)){

card.classList.add("ok");

ok++;
okCredits+=m.cr;

}else{

card.classList.add("pending");

}

grid.appendChild(card);

});

document.getElementById("aprobadas").textContent=ok;
document.getElementById("pendientes").textContent=pensum.length-ok;
document.getElementById("creditosOk").textContent=okCredits;

var progress=Math.round((okCredits/totalCredits)*100);

document.getElementById("progress").textContent=progress+"%";

});