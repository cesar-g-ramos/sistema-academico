document.addEventListener("DOMContentLoaded",function(){

if(localStorage.getItem("sea_admin")!=="1"){
window.location.href="admin_login.html";
}

renderStudents();
renderTeachers();
renderMaterias();
renderProgramas();
renderAspirantes();
renderStats();
renderActivity();

});

function getData(key){

try{
return JSON.parse(localStorage.getItem(key)) || [];
}catch(e){
return [];
}

}

function saveData(key,data){

localStorage.setItem(key,JSON.stringify(data));

}

/* STUDENTS */

function renderStudents(){

var user=JSON.parse(localStorage.getItem("sea_user")||"{}");

var box=document.getElementById("studentsList");

box.innerHTML="";

if(!user.nombre) return;

box.innerHTML=
"<div class='itemRow'>"+user.nombre+" - "+user.email+"</div>";

}

/* TEACHERS */

function renderTeachers(){

var list=getData("sea_admin_teachers");

var box=document.getElementById("teachersList");

box.innerHTML="";

list.forEach(function(t){

box.innerHTML+=
"<div class='itemRow'>"+t+"</div>";

});

}

function addTeacher(){

var name=document.getElementById("teacherName").value.trim();

if(!name) return;

var list=getData("sea_admin_teachers");

list.push(name);

saveData("sea_admin_teachers",list);

renderTeachers();

}

/* COURSES */

function renderMaterias(){

var list=getData("sea_admin_materias");

var box=document.getElementById("materiasList");

box.innerHTML="";

list.forEach(function(m){

box.innerHTML+=
"<div class='itemRow'>"+m+"</div>";

});

}

function addMateria(){

var name=document.getElementById("materiaNombre").value.trim();

if(!name) return;

var list=getData("sea_admin_materias");

list.push(name);

saveData("sea_admin_materias",list);

renderMaterias();

}

/* PROGRAMAS */

function renderProgramas(){

var list=getData("sea_admin_programas");

var box=document.getElementById("programasList");

box.innerHTML="";

list.forEach(function(p){

box.innerHTML+=
"<div class='itemRow'>"+p+"</div>";

});

}

function addPrograma(){

var name=document.getElementById("programaNombre").value.trim();

if(!name) return;

var list=getData("sea_admin_programas");

list.push(name);

saveData("sea_admin_programas",list);

renderProgramas();

}

/* ASPIRANTES */

function renderAspirantes(){

var list=getData("sea_aspirantes");

var box=document.getElementById("aspirantesList");

box.innerHTML="";

list.forEach(function(a){

box.innerHTML+=
"<div class='itemRow'>"+a.nombre+" - "+a.estado+"</div>";

});

}

/* STATS */

function renderStats(){

document.getElementById("statStudents").textContent=
getData("sea_user").nombre?1:0;

document.getElementById("statTeachers").textContent=
getData("sea_admin_teachers").length;

document.getElementById("statCourses").textContent=
getData("sea_admin_materias").length;

document.getElementById("statApplicants").textContent=
getData("sea_aspirantes").length;

}

/* ACTIVITY */

function renderActivity(){

var box=document.getElementById("activityLog");

box.innerHTML=
"<div class='itemRow'>Sistema iniciado</div>"+
"<div class='itemRow'>Panel administrativo activo</div>";

}

/* LOGOUT */

function logout(){

localStorage.removeItem("sea_admin");

window.location.href="admin_login.html";

}