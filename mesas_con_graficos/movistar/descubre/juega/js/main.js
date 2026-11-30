        $(function(){
            var juego=localStorage.juego;
            if ((window.location.href).search("init")>=0) {
				localStorage.removeItem("juego");
				juego=undefined;
			}
            // init game global vars
            if (juego==undefined) {
                var totalPreguntas=10;
                var totalQuesitos=4;
                juego={
                    pendientes: totalQuesitos,
                    activa: -1,
                    acierto: [],
                    fallo: [],
                    random: []
                };
                // elegir random
                var preguntas=[];   for (var i=0;i<totalPreguntas;i++) preguntas.push(i+1);
                for (var i=0;i<juego.pendientes;i++) {
                    var r=Math.floor(Math.random()*preguntas.length);
                    juego.random.push(preguntas.splice(r,1)[0]);
                }
                localStorage.setItem("juego",JSON.stringify(juego));
            } else juego=JSON.parse(juego);
            
            // mostrar estado de las preguntas
            for (var i=0;i<juego.acierto.length;i++) {
                $(".quesito").eq(juego.acierto[i]).addClass("acierto");
            }
            for (var i=0;i<juego.fallo.length;i++) {
                $(".quesito").eq(juego.fallo[i]).addClass("fallo");
            }
            
            // comprobar fin de juego
            if (juego.pendientes==0) {
                localStorage.removeItem("juego");
                setTimeout(function(){
                    if (juego.fallo.length==0) {
                        // sin fallos (todas aciertos)
				  // simple enhorabuena
				  window.location="ganar.html";
                        // ir a introducir datos y ranking
                        //window.location="../ranking/datos.html";
                    } else {
                        // algun fallo, simplemente game-over
                        localStorage.removeItem("juego");
                        window.location="perder.html";
                    }
                },2000);
            } else {    // permitir jugar
                $(".quesito").click(function(){
                    if ($(this).is(".acierto") || $(this).is(".fallo")) return;
                    var index=$(this).index();
                    
                    // elegir pregunta
                    var pregunta=juego.random[index];
                    juego.activa=index;
                    
                    localStorage.setItem("juego",JSON.stringify(juego));
                    window.location="items/item"+pregunta+".html";
                });
            }
        });

        function volver() {
            localStorage.removeItem("juego");
            window.location='../index.html';
        }