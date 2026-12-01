const botonMenu = document.getElementById("boton");
const menu = document.getElementById("menu");

botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    botonMenu.classList.toggle("activo", abierto);
    botonMenu.setAttribute("aria-expanded", abierto);
});

menu.querySelectorAll("a").forEach(enlace => {
    enlace.addEventListener("click", () => {
        menu.classList.remove("abierto");
        botonMenu.classList.remove("activo");
        botonMenu.setAttribute("aria-expanded", false);
    });
});

