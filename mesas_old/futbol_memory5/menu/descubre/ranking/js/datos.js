$(function(){
    var onFocus=null;
    $(".formulario .item").click(function(){
        setFocus($(this));
    });
    function setFocus(input) {
        if (onFocus) onFocus.removeClass("focus");
        onFocus=input;
        onFocus.addClass("focus");
    };
    setFocus($("#nombre").closest(".item"));
    
    $(".teclado .tecla").click(function(){
        if (onFocus==null) return;
        
        var input=onFocus.find("input");
        var texto=input.val();
        
        var valor=$(this).attr("charcode");
        if (valor==undefined) {
            if (texto.length<input.attr("maxlength")) {
                valor=$(this).text();
                texto+=valor;
            }
        } else {
            if (valor=="borrar") texto=texto.substr(0,texto.length-1);
        }
            
        input.val(texto);
    });
    
    $(".button#cancelar").click(function(){
        window.location="ranking.html";
    });
    
    var modal=$(".pagina.modal");
    modal.hide();
    
    $(".pagina.modal .close").click(function(){modal.hide();});
    
    $(".button#aceptar").click(function(){
        var mensaje=[];
        // comprobar campos
        if ($("input#nombre").val().length==0) {
            mensaje.push("Campo Nombre está vacio.");
        }
        if ($("input#pais").val().length==0) {
            mensaje.push("Campo Nacionalidad está vacio.");
        }
        if ($("input#edad").val().length==0) {
            mensaje.push("Campo Edad está vacio.");
        }
        if ($("input#mail").val().length==0) {
            mensaje.push("Campo E-Mail está vacio.");
        }
        if (!$("input#mail")[0].checkValidity()) {
            mensaje.push("Campo E-Mail no es correcto.");
        }
        
        if (mensaje.length>0) {
            var contenido=$(".pagina.modal #mensaje");
            contenido.text("");
            var contenidoHtml="";
            for (var i=0;i<mensaje.length;i++) {
                contenidoHtml+='<div>'+mensaje[i]+'</div>';
            }
            contenido.html(contenidoHtml);
            modal.show();
        } else {
            // datos correctos
            // guardar en Ranking
            var ranking=localStorage.ranking;
            if (ranking==undefined) ranking=[];
            else ranking=JSON.parse(ranking);
            var entrada={
                nombre: $("input#nombre").val(),
                pais: $("input#pais").val(),
                edad: $("input#edad").val(),
                mail: $("input#mail").val()
            }
            ranking.push(entrada);
            localStorage.ranking=JSON.stringify(ranking);
            // saltar a ranking
            window.location="ranking.html";
        }
    });
    //*/
    
});