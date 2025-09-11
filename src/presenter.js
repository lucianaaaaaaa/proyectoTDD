import Tarifa from "./tarifa";

const tarifa = new Tarifa();

document.getElementById("ticket-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const perdido = document.getElementById("ticket-perdido").value === "true";
    const resultado = tarifa.indicarPerdido(perdido);

    document.getElementById("resultado-ticket").innerText = resultado;

    if (perdido) {
        const penalidad = tarifa.mostrarPenalidad();
        document.getElementById("resultado-penalidad").innerText = `Penalidad: ${penalidad}`;
    } else {
        document.getElementById("resultado-penalidad").innerText = ""; 
    }
});