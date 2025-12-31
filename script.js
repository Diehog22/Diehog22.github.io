function mostrar(id) {
    document.querySelectorAll(".contenido").forEach(seccion => {
        seccion.classList.add("oculto");
    });

    document.getElementById(id).classList.remove("oculto");
}

function descargarImagen(img) {
    const link = document.createElement("a");
    link.href = img.src;
    link.download = img.src.split("/").pop();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
