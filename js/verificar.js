document.addEventListener("DOMContentLoaded",function(){

function buscarDocumento(codigo){

var certificados=
JSON.parse(localStorage.getItem("sea_certificados") || "[]");

for(var i=0;i<certificados.length;i++){

if(certificados[i].code===codigo){

return{
tipo:certificados[i].tipo,
fecha:certificados[i].fecha,
estado:"VÁLIDO"
};

}

}

var carnet=
JSON.parse(localStorage.getItem("sea_user") || "{}");

if(codigo.includes(carnet.codigo)){

return{
tipo:"Carnet estudiantil",
fecha:"Activo",
estado:"VÁLIDO"
};

}

return null;

}

document
.getElementById("btnVerificar")
.addEventListener("click",function(){

var codigo=
document.getElementById("codigoInput")
.value.trim();

var res=buscarDocumento(codigo);

var box=document.getElementById("resultadoBox");

box.style.display="block";

if(!res){

box.innerHTML=
"<h3 class='verify-bad'>Documento NO válido</h3>"+
"<p>No se encontró ningún documento con ese código.</p>";

return;

}

box.innerHTML=

"<h3 class='verify-ok'>Documento verificado</h3>"+

"<p><strong>Tipo:</strong> "+res.tipo+"</p>"+

"<p><strong>Fecha:</strong> "+res.fecha+"</p>"+

"<p><strong>Estado:</strong> "+res.estado+"</p>";

});

});