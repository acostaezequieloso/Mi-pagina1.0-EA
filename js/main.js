// funcion que me aplica el estil a la opcion seleccionada en el menuy quita la previamente seleccionado
function seleccionar(link){
    var opciones = document.querySelectorAll('#links a')
    opciones[0].className = "";
    opciones[1].className = "";
    opciones[2].className = "";
    opciones[3].className = "";
    opciones[4].className = "";
    link.className = "seleccionado";


    //hacemos desaparecer el menu una vez que se ha seleccionado una en el modo reponsive

    var x = DocumentFragment.getElementById("nav");
    x.className = ""
}
//funcion que muestra el menu resposive
function resposniveMenu(){
    var x = document.getElementById("nav");
    if(x.className===""){
        x.className = "resposive";
    }else{
        x.className = "";
    }
}
// detecto el scrolling para aplicar la animacion de las barra de habilidades

window.onscroll = function(){
    efectoHabilidades()
};
//funcion que aplica la animacion de la barra de habilidades

function efectoHabilidades(){
    var skills = document.getElementById("skills")
    var distancia_skills = window.innerHeight - skills.getBoundingClientRect().top;
    if(distancia_skills >=300){
        document.getElementById("html").classList.add("barra-progreso1")
        document.getElementById("html").classList.add("barra-progreso2")
        document.getElementById("html").classList.add("barra-progreso3")
        document.getElementById("html").classList.add("barra-progreso4")
    }
}