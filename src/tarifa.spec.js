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

    it("Validar que la hora de salida no sea anterior a la de ingreso", () => {
        const tarifa = new Tarifa();
        tarifa.registrarHoraIngreso("10:30");
        const resultado1 = tarifa.registrarHoraSalida("09:00");
        expect(resultado1).toBe("Error: La hora de salida no puede ser anterior o igual a la hora de ingreso.");
        const resultado2 = tarifa.registrarHoraSalida("11:00");
        expect(resultado2).toBe("Hora de salida registrada: 11:00");
    });
    it("Calcular y mostrar tarifa base por hora (sin redondeo)", () => {
        const tarifa = new Tarifa();
        tarifa.registrarHoraIngreso("10:00");
        tarifa.registrarHoraSalida("13:00");
        expect(tarifa.calcularTarifaBase()).toBe("Tarifa base: Bs 30");
    });
    it("Calcular y mostrar tarifa nocturna por hora", () =>
    {
        const tarifa = new Tarifa();
        tarifa.registrarHoraIngreso("22:00");
        tarifa.registrarHoraSalida("23:00");
        expect(tarifa.calcularTarifaNocturna()).toBe("Tarifa nocturna: Bs 6");
        tarifa.registrarHoraIngreso("20:00");
        tarifa.registrarHoraSalida("21:00");
        expect(tarifa.calcularTarifaNocturna()).toBe("La tarifa nocturna solo se aplica entre las 22:00 y las 6:00.");

    });
});