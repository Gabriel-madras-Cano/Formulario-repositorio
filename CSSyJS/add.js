const swith = document.querySelector(".boton_cambiar_estilo");

swith.addEventListener("click", e =>{
        swith.classList.toggle("active");
        document.body.classList.toggle("active");
}
)