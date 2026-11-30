var juego;
var timeout;

$(function(){ 
    juego=localStorage.juego;
    if (juego!==undefined) juego=JSON.parse(juego);
    jugando=true;
    
   $(".respuesta").click(function(){
       clearTimeout(timeout);
       if (!jugando) return;
       
       if ($(this).attr("correcta")!=undefined) {
           acierto();
       } else {
           fallo();
           $(this).addClass("fallo");
       }
       // mostrar
       $(".respuesta[correcta]").addClass("correcta");
       jugando=false;
       // volver
       setTimeout(function() {
           window.location="../index.html";
       },3000);
   });
    
    timeout=setTimeout(function(){
        $(".respuesta[correcta]").addClass("fallo");
        jugando=false;
        fallo();
        // volver
        setTimeout(function() {
           window.location="../index.html";
        },2000);
    },10000);
    
});

function acierto() {
    juego.acierto.push(juego.activa);
    juego.pendientes--;
    localStorage.juego=JSON.stringify(juego);
}

function fallo() {
    juego.fallo.push(juego.activa);
    juego.pendientes--;
    localStorage.juego=JSON.stringify(juego);
}