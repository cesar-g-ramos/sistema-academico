document.addEventListener("DOMContentLoaded",function(){

SEA.init();

var notas = [];

try{
notas = JSON.parse(localStorage.getItem("sea_notas")) || [];
}catch(e){}

if(notas.length===0) return;

function definitiva(n1,n2,n3){
return ((Number(n1)+Number(n2)+Number(n3))/3);
}

var labels=[];
var proms=[];
var creditsOk=0;
var creditsTotal=0;

notas.forEach(function(n){

var def=definitiva(n.n1,n.n2,n.n3);

labels.push(n.asig);
proms.push(def.toFixed(2));

creditsTotal+=n.credits;

if(def>=3){
creditsOk+=n.credits;
}

});

var avg =
(proms.reduce((a,b)=>Number(a)+Number(b))/proms.length).toFixed(2);

document.getElementById("avgValue").textContent=avg;

document.getElementById("creditsOk").textContent=creditsOk;

document.getElementById("creditsPending").textContent=
creditsTotal-creditsOk;

var progress =
Math.round((creditsOk/creditsTotal)*100);

document.getElementById("progressValue").textContent=
progress+"%";

new Chart(document.getElementById("chartNotas"),{

type:"bar",

data:{
labels:labels,
datasets:[{
label:"Promedio",
data:proms,
backgroundColor:"#1D4ED8"
}]
},

options:{
scales:{
y:{
beginAtZero:true,
max:5
}
}
}

});

new Chart(document.getElementById("chartCreditos"),{

type:"doughnut",

data:{
labels:["Aprobados","Pendientes"],
datasets:[{
data:[creditsOk,creditsTotal-creditsOk],
backgroundColor:["#22c55e","#ef4444"]
}]
}

});

});