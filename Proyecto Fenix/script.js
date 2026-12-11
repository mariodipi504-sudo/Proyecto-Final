
const formulario = document.getElementById("formulario");

if (formulario) {
    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const asunto = document.getElementById("asunto").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();
        const resultado = document.getElementById("resultado");

        const correoValido = /^[^\s@]+@ucenm\.net$/i;

        if (!nombre || !correo || !asunto || !mensaje) {
            resultado.style.color = "orange";
            resultado.textContent = "Completa todos los campos.";
            return;
        }

        if (!correoValido.test(correo)) {
            resultado.style.color = "#ff5555";
            resultado.textContent =
                "Correo incorrecto. Debe utilizar un correo @ucenm.net.";
            return;
        }

        resultado.style.color = "#42e66c";
        resultado.textContent =
            "¡Formulario validado correctamente!";

        alert("Los datos fueron validados correctamente.");
        formulario.reset();
    });
}
