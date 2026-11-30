var puzzle=[];
var moviendo=0;
var jugando=true;
var tiempo=90;
var timer=null;
var tiles=3;
var tileSizeX=408/tiles;
var tileSizeY=308/tiles;
var completado=false;

$(function(){
    jugando=false;
    // iniciar juego
    
    // crear piezas
    for (var i=1;i<(tiles*tiles);i++) {
        var pieza=$("<div id='"+i+"' />").addClass("pieza");
        $(".canvas").append(pieza);
    }
    
    $(".pieza").click(mover);
    $(".pieza").css({width: tileSizeX+"px",height: tileSizeY+"px" });
    
    $(".pagina.modal").hide();
    $(".pagina.modal .close").click(continuar);
    
    // puzzle original (ordenado) para mostrar
    for (var i=0;i<tiles;i++) {
        puzzle[i]=[];
        for (var j=0;j<tiles;j++) {
            puzzle[i][j]=(i*tiles)+j;
        }
    }
    
    resituar();
    
    setTimeout(start,3000);
});
  
function start() {
    // desordenar
    desordenar();
    resituar();
    
    // comenzar tiempo
    $(".reloj").text(tiempo+" seg");
    timer=setInterval(tick,1000);
    
    jugando=true;
};


function desordenar() {
    var librex=0, librey=0;
    
    for (var mov=0;mov<200;mov++) {
        var dir=Math.floor(Math.random()*4);
        switch(dir) {
            case 0: // derecha
                if (librex<(tiles-1)) {
                    puzzle[librex][librey]=puzzle[librex+1][librey];
                    librex++;
                    puzzle[librex][librey]=0;
                }
                break;
            case 1: // izquierda
                if (librex>0) {
                    puzzle[librex][librey]=puzzle[librex-1][librey];
                    librex--;
                    puzzle[librex][librey]=0;
                }
                break;
            case 2: // abajo
                if (librey<(tiles-1)) {
                    puzzle[librex][librey]=puzzle[librex][librey+1];
                    librey++;
                    puzzle[librex][librey]=0;
                }
                break;
            case 3: // arriba
                if (librey>0) {
                    puzzle[librex][librey]=puzzle[librex][librey-1];
                    librey--;
                    puzzle[librex][librey]=0;
                }
                break;
        }
    }
}


function resituar() {
        // repartir trozos (colocarles su fondo)
    for (var i=0;i<tiles;i++) {
        for (var j=0;j<tiles;j++) {
            p=(i*tiles)+j;
            $(".pieza#"+p).css("background-position", "-"+(i*tileSizeX)+"px -"+(j*tileSizeY)+"px");
        }
    }
    
    // resituar trozos
    for (var i=0;i<tiles;i++) {
        for (var j=0;j<tiles;j++) {
            var p=puzzle[i][j]; 
            if (p!=0) {
                $(".pieza#"+p).attr("placeX", i);
                $(".pieza#"+p).attr("placeY", j);
                $(".pieza#"+p).css("left", (i*tileSizeX)+"px");
                $(".pieza#"+p).css("top", (j*tileSizeY)+"px");
            }
        }
    }
}


function mover() {
    if (!jugando) return;
    
    var x=parseInt($(this).attr("placeX"));
    var y=parseInt($(this).attr("placeY"));
        
    var librex=null, librey=null;
    var desplx=0, desply=0;
    
    if (x<(tiles-1) && puzzle[x+1][y]==0) {
        librex=x+1; librey=y;
        desplx=1;
    } else if (x>0 && puzzle[x-1][y]==0) {
        librex=x-1; librey=y;
        desplx=-1;
    } else if (y<(tiles-1) && puzzle[x][y+1]==0) {
        librex=x; librey=y+1;
        desply=1;
    } else if (y>0 && puzzle[x][y-1]==0) {
        librex=x; librey=y-1;
        desply=-1;
    }

    
    if (librex!=null && librey!=null) {
        moviendo++;
        $(this).animate({left:"+="+(desplx*tileSizeX)+"px", top:"+="+(desply*tileSizeY)+"px"}, comprobar);
        // update puzzle (this & libre)
        puzzle[librex][librey]=puzzle[x][y];
        puzzle[x][y]=0;
        // update pos this
        $(this).attr("placeX", librex);
        $(this).attr("placeY", librey);
    };
}

function comprobar() {
    moviendo--;
    if (moviendo>0 || !jugando) return;     // comprobar solo si todas quietas
    for (var i=0;i<tiles;i++) {
        for (var j=0;j<tiles;j++) {
            if (puzzle[i][j]!=((i*tiles)+j)) {
                return false;
            }
        }
    }
    jugando=false;
    completado=true;
    $(".modal#completado").show();
    setTimeout(continuar, 5000);
    return true;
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
    } else $(".reloj").text(tiempo+'"');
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