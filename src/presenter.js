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
        document.getElementById("hora-ingreso-section").style.display = "none"; 
    } else {
        document.getElementById("resultado-penalidad").innerText = ""; 
        document.getElementById("hora-ingreso-section").style.display = "block"; 
        document.getElementById("hora-salida-section").style.display = "block";
        document.getElementById("calcular-tarifa-section").style.display = "block";
    }
});

document.getElementById("registrar-hora-ingreso").addEventListener("click", () => {
    const fechaHora = document.getElementById("hora-ingreso").value;
    const mensaje = tarifa.registrarHoraIngreso(fechaHora);
    document.getElementById("resultado-hora-ingreso").innerText = mensaje;
});

document.getElementById("registrar-hora-salida").addEventListener("click", () => {
    const fechaHora = document.getElementById("hora-salida").value;
    const mensaje = tarifa.registrarHoraSalida(fechaHora);
    document.getElementById("resultado-hora-salida").innerText = mensaje;

});

document.getElementById("calcular-tarifa").addEventListener("click", () => {
    const horaIngreso = tarifa.fechaHoraIngreso.getHours();
    const horaSalida = tarifa.fechaHoraSalida.getHours();
    const esIngresoNocturno = horaIngreso >= 22 || horaIngreso < 6;
    const esSalidaNocturna = horaSalida >= 22 || horaSalida < 6;
    let mensaje;
    if (esIngresoNocturno && esSalidaNocturna) {
        mensaje = tarifa.calcularTarifaNocturna();
    } else {
        mensaje = tarifa.calcularTarifaBase();
    }
    document.getElementById("resultado-tarifa").innerText = mensaje;
});
