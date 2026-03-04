document.addEventListener("DOMContentLoaded",function(){

SEA.init();

function calc(){

var n1=parseFloat(document.getElementById("n1").value)||0;
var n2=parseFloat(document.getElementById("n2").value)||0;
var n3=parseFloat(document.getElementById("n3").value)||0;

var prom=((n1+n2+n3)/3).toFixed(2);

var promEl=document.getElementById("promedioSim");
var estadoEl=document.getElementById("estadoSim");
var riesgoEl=document.getElementById("riesgoSim");

promEl.textContent=prom;

promEl.className="resultValue";

if(prom>=3){

estadoEl.textContent="Aprobado";
estadoEl.className="resultValue ok";

riesgoEl.textContent="Sin riesgo";

}else if(prom>=2.5){

estadoEl.textContent="En riesgo";
estadoEl.className="resultValue warn";

riesgoEl.textContent="Podrías habilitar";

}else{

estadoEl.textContent="Reprobado";
estadoEl.className="resultValue bad";

riesgoEl.textContent="Alto riesgo académico";

}

}

document.getElementById("btnCalc")
.addEventListener("click",calc);

});