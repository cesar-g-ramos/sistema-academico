document.addEventListener("DOMContentLoaded", function(){

var user = SEA.init();

function generateQR(text){

var size = 120;
var cells = 21;
var cell = size / cells;

var rects="";

for(var i=0;i<cells;i++){
for(var j=0;j<cells;j++){

var show = ((i*j + text.length) % 3)==0;

if(show){

rects += '<rect x="'+(j*cell)+'" y="'+(i*cell)+'" width="'+cell+'" height="'+cell+'" fill="#0B2A55"/>';

}

}
}

return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'">'+rects+'</svg>';

}

document.getElementById("carnetNombre").textContent = user.nombre;
document.getElementById("carnetCodigo").textContent = user.codigo;
document.getElementById("carnetPrograma").textContent = user.programa;
document.getElementById("carnetFacultad").textContent = user.facultad;
document.getElementById("carnetPeriodo").textContent = user.periodo;

var foto = SEA.avatarSrc(user);

document.getElementById("carnetFoto").src = foto;

document.getElementById("qrBox").innerHTML =
generateQR(user.codigo + "-" + user.periodo);

document.getElementById("btnPrintCarnet").addEventListener("click",function(){

var html =
'<!DOCTYPE html><html><head><title>Carnet</title>'+
'<style>body{font-family:Arial;text-align:center}</style>'+
'</head><body>'+
document.getElementById("carnet").outerHTML+
'</body></html>';

var w = window.open("","","width=400,height=600");

w.document.write(html);
w.document.close();

setTimeout(function(){

w.print();

},500);

});

});