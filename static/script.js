function mostrarPaso1(){

// FRASE 1
const f1 = document.getElementById("frase1");
if(f1){
    f1.classList.remove("oculto");
}

// FRASE 2
setTimeout(function(){

    const f2 = document.getElementById("frase2");

    if(f2){
        f2.classList.remove("oculto");
    }

},2000);


// FRASE 3
setTimeout(function(){

    const f3 = document.getElementById("frase3");

    if(f3){
        f3.classList.remove("oculto");
    }

},4000);


// APARECE EL RAMO
setTimeout(function(){

    const ramo = document.getElementById("ramo");

    if(ramo){
        ramo.classList.remove("oculto");
    }

},6000);


// ANIMACIÓN DE LA ENVOLTURA
setTimeout(function(){

    const wrap = document.getElementById("wrap");

    if(wrap){

        wrap.style.opacity = 0;

        wrap.animate(
        [
            {opacity:0, transform:"translateY(60px)"},
            {opacity:1, transform:"translateY(0px)"}
        ],
        {
            duration:900,
            easing:"ease-out",
            fill:"forwards"
        });

    }

},7500);


// APARECE EL LAZO
setTimeout(function(){

    const bow = document.getElementById("bow");

    if(bow){

        bow.style.opacity = 0;

        bow.animate(
        [
            {opacity:0, transform:"scale(0.6)"},
            {opacity:1, transform:"scale(1)"}
        ],
        {
            duration:700,
            easing:"ease-out",
            fill:"forwards"
        });

    }

},8500);

}