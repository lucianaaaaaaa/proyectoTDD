import Tarifa from "./tarifa";

describe("Tarifa", () => {
    it("Indicar y mostrar si el ticket fue perdido o no", () => {
        const tarifa = new Tarifa();
        tarifa.indicarPerdido(true);
        expect(tarifa.showTarifa()).toBe("El ticket fue perdido");
        tarifa.indicarPerdido(false);
        expect(tarifa.showTarifa()).toBe("El ticket no fue perdido");
    });

    it("Mostrar penalidad por ticket perdido", () => {
        const tarifa = new Tarifa();
        tarifa.indicarPerdido(true);
        expect(tarifa.mostrarPenalidad()).toBe(80);
    });

    it("Registrar y mostrar hora de ingreso", () => {
        const tarifa = new Tarifa();
        const hora = "10:30 AM";
        tarifa.registrarHoraIngreso(hora);
        expect(tarifa.mostrarHoraIngreso()).toBe(`Hora de ingreso: ${hora}`); 
    });

    it("Registrar y mostrar hora de salida", () => {
        const tarifa = new Tarifa();
        const hora = "02:30 PM";
        tarifa.registrarHoraSalida(hora);
        expect(tarifa.mostrarHoraSalida()).toBe(`Hora de salida: ${hora}`); 
    });
});