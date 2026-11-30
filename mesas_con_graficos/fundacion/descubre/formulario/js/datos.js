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
	var maxlength=input.attr("maxlength");
        if (valor==undefined) {
            if (texto.length<maxlength) {
                valor=$(this).text();
                texto+=valor;
            }
        } else {
            if (valor=="borrar") texto=texto.substr(0,texto.length-1);
        }
            
        input.val(texto).focus();
    });

    
    $(".button#cancelar").click(function(){
        window.location="ranking.html";
    });
    
    var modal=$(".pagina.modal");
    modal.hide();
    
    $(".pagina.modal .close").click(function(){modal.hide();});
    
	var contenido=$(".pagina.modal #mensaje");
    $(".button#aceptar").click(function(){
        var mensaje=[];
        // comprobar campos
        if ($("input#nombre").val().length==0) {
            mensaje.push("Campo Nombre está vacio.");
        }
        if ($("input#apellidos").val().length==0) {
            mensaje.push("Campo Apellidos está vacio.");
        }
        if ($("select#pais").val().length==0) {
            mensaje.push("Campo Nacionalidad está vacio.");
        }
        if ($("input#mail").val().length==0) {
            mensaje.push("Campo E-Mail está vacio.");
        } else
        if (!$("input#mail")[0].checkValidity()) {
            mensaje.push("Campo E-Mail no es correcto.");
        }
        /*
        if ($("input#mail_confirm").val().length==0) {
            mensaje.push("Confirme su E-Mail.");
        } else
        if ($("input#mail").val()!=$("input#mail_confirm").val()) {
            mensaje.push("La confirmación de E-Mail no es correcta.");
        }
        //*/
        
        
        if (mensaje.length>0) {
            contenido.text("");
            var contenidoHtml="";
            for (var i=0;i<mensaje.length;i++) {
                contenidoHtml+='<div>'+mensaje[i]+'</div>';
            }
            contenido.html(contenidoHtml);
            modal.show();
        } else {
            // datos correctos
            var form=$("form");
		
            contenido.html("Enviando...");
            modal.show();
			
            $.ajax({
                 url: form.attr("action"),
                 type: "POST",
                 data: form.serialize(),
			     error: error,
			     success: fin
            });
        }
    });
    
    function error(a,b,c) {
	  alert("ERROR: "+b+": "+c);
    };
    function fin(a,b,c) {
         // saltar a gracias
        window.location="gracias.html";
    };
    
    
});