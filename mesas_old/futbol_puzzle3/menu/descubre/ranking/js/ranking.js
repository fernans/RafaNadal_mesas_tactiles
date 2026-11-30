$(function(){
    var plantilla='<tr><td id="nombre"></td><td id="pais"></td><td class="right" id="edad"></td></tr>';

    var ranking=localStorage.ranking;
    if (ranking==undefined) ranking=[];
    /*
        {nombre:"hola", pais:"mio", edad:15},
        {nombre:"hola", pais:"mio", edad:15},
        {nombre:"hola", pais:"mio", edad:15},
        {nombre:"hola", pais:"mio", edad:15},
        {nombre:"hola", pais:"mio", edad:15},
        {nombre:"hola", pais:"mio", edad:15},
        {nombre:"hola", pais:"mio", edad:15},
        {nombre:"hola", pais:"mio", edad:15},
        {nombre:"hola", pais:"mio", edad:15},
        {nombre:"hola", pais:"mio", edad:15}
    ];
    //*/
    else ranking=JSON.parse(ranking);
    
    var tabla=$(".bloque table");
    for (var i=ranking.length-1; i>=0; i--) {
        var elem=$(plantilla);
        elem.find("#nombre").text(ranking[i].nombre);
        elem.find("#pais").text(ranking[i].pais);
        elem.find("#edad").text(ranking[i].edad);
        tabla.append(elem);
    }
    
    setTimeout(function(){window.location="../index.html";},10000);
});