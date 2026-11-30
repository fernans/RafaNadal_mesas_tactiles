var piezas=[];
var fase=0; // 0 = sin abrir, 1 = abierta una, 2 = abierta dos
var cartaA=null, cartaB=null;   // cartas abiertas (comparadas)
var acertadas=0;
var jugando=false;
var tiempo=90;
var timer=null;
var tiles=4;
var completado=false;

$(function(){
    jugando=false;
    
    $(".pagina.modal").hide();
    $(".pagina.modal .close").click(continuar);
    
    $(".pieza").click(abrir);
    
    // iniciar juego
    var pendientes=[1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];
    // repartir
    piezas=[];
    for (var i=0;i<tiles;i++) {
        for (var j=0;j<tiles;j++) {
            var elem=pendientes.splice(Math.floor(Math.random()*pendientes.length),1);
            piezas[i*tiles+j]=elem;
            $(".pieza#"+(i*tiles+j)+" .front").css("background-image",'url(media/'+elem+'.png)');
            $(".pieza#"+(i*tiles+j)).attr("carta",elem);
        }
    }

    // comenzar tiempo
    $(".reloj").text(tiempo+" seg");
    timer=setInterval(tick,1000);
    
    jugando=true;
});

function abrir() {
    if (!jugando) return;
    _this=$(this);
    if (fase==0) {
        // abrir primera carta
        if (!_this.hasClass("flipped")) {
            cartaA=_this;
            _this.toggleClass("flipped");
            fase=1;
        }
    } else if (fase==1) {
        // abrir segunda carta
        if (!_this.hasClass("flipped")) {
            cartaB=_this;
            _this.toggleClass("flipped");
            fase=2;
            setTimeout(comprobar,1500);
        }
    }
}

function comprobar() {
    if (cartaA.attr("carta")==cartaB.attr("carta")) {
        // marcarlas como acertadas y seguir
        cartaA.addClass("acertada");
        cartaB.addClass("acertada");
        acertadas++;
        fase=0;
        if (acertadas==tiles*2) {
            // ganar
            jugando=false;
            completado=true;
            $(".modal#completado").show();
            setTimeout(continuar, 5000);
        }
    } else {
        // cerrarlas, y seguir
        cartaA.removeClass("flipped");
        cartaB.removeClass("flipped");
        fase=0;
    }
}

function tick() {
    if (!jugando) {
        clearInterval(timer);
        return;
    }
    tiempo--;
    if (tiempo<0) {
        jugando=false;
        completado=false;
        $(".modal#timeout").show();
        setTimeout(continuar, 5000);
    } else $(".reloj").text(tiempo+" seg");
}

function continuar() {
    if (completado) {
	   window.location='../index.html';
        //window.location='../ranking/datos.html';
    } else
        window.location='../index.html';
}

function volver() {
    window.location='../index.html';
}