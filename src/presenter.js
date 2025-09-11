import Tarifa from "./tarifa";

const tarifa = new Tarifa();

document.getElementById("ticket-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const perdido = document.getElementById("ticket-perdido").value === "true";
    tarifa.indicarPerdido(perdido);

    document.getElementById("resultado-ticket").innerText = tarifa.showTarifa();

    const visibilidad = tarifa.determinarSeccionesVisibles();
    document.getElementById("resultado-penalidad").innerText = visibilidad.penalidadVisible ? `Penalidad: ${tarifa.mostrarPenalidad()}` : "";
    document.getElementById("hora-ingreso-section").style.display = visibilidad.ingresoVisible ? "block" : "none";
    document.getElementById("hora-salida-section").style.display = visibilidad.salidaVisible ? "block" : "none";
    document.getElementById("calcular-tarifa-section").style.display = visibilidad.calcularTarifaVisible ? "block" : "none";
});

document.getElementById("registrar-hora-ingreso").addEventListener("click", () => {
    const fechaHora = document.getElementById("hora-ingreso").value;
    document.getElementById("resultado-hora-ingreso").innerText = tarifa.registrarHoraIngreso(fechaHora);
});

document.getElementById("registrar-hora-salida").addEventListener("click", () => {
    const fechaHora = document.getElementById("hora-salida").value;
    document.getElementById("resultado-hora-salida").innerText = tarifa.registrarHoraSalida(fechaHora);
});

document.getElementById("calcular-tarifa").addEventListener("click", () => {
    document.getElementById("resultado-tarifa").innerText = tarifa.calcularTarifaPorHorario();
});
