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
        expect(tarifa.mostrarPenalidad()).toBe(80.00);
    });

    it("Registrar y mostrar hora de ingreso", () => {
        const tarifa = new Tarifa();
        const fechaHora = "2025-09-11T10:30:00";
        tarifa.registrarHoraIngreso(fechaHora);
        expect(tarifa.mostrarHoraIngreso()).toBe(`Hora de ingreso: ${new Date(fechaHora).toLocaleString()}`);
    });

    it("Registrar y mostrar hora de salida", () => {
        const tarifa = new Tarifa();
        const fechaHoraSalida = "2025-09-11T12:30:00";
        tarifa.registrarHoraSalida(fechaHoraSalida);
        expect(tarifa.mostrarHoraSalida()).toBe(`Hora de salida: ${new Date(fechaHoraSalida).toLocaleString()}`);
    });

    it("Validar que la hora de salida no sea anterior a la de ingreso", () => {
        const tarifa = new Tarifa();
        tarifa.registrarHoraIngreso("2025-09-11T10:30:00");
        const resultado = tarifa.registrarHoraSalida("2025-09-11T09:30:00");
        expect(resultado).toBe("La hora de salida no puede ser anterior o igual a la hora de ingreso.");
    });
    it("Calcular tarifa base con fechas", () => {
        const tarifa = new Tarifa();
        tarifa.registrarHoraIngreso("2025-09-11T10:30:00");
        tarifa.registrarHoraSalida("2025-09-11T13:30:00"); 
        expect(tarifa.calcularTarifaBase()).toBe("Tarifa base: Bs 30.00");
    });
    it("Aplicar y mostrar tope maximo diario en tarifa base", () => {
        const tarifa = new Tarifa();
        tarifa.registrarHoraIngreso("2025-09-11T08:00:00");
        tarifa.registrarHoraSalida("2025-09-11T20:00:00");
        expect(tarifa.calcularTarifaBase()).toBe("Tarifa base: Bs 50.00");
    });
    it("Calcular tarifa base redondeando hacia arriba", () => {
        const tarifa = new Tarifa();
        tarifa.registrarHoraIngreso("2025-09-11T10:30:00");
        tarifa.registrarHoraSalida("2025-09-11T13:45:00");
        expect(tarifa.calcularTarifaBase()).toBe("Tarifa base: Bs 40.00");
    });
    it("Calcular tarifa redondeo monetario final", () => {
        const tarifa = new Tarifa();
        tarifa.registrarHoraIngreso("2025-09-11T10:30:00");
        tarifa.registrarHoraSalida("2025-09-11T13:33:00");
        expect(tarifa.calcularTarifaBase()).toBe("Tarifa base: Bs 40.00");
    });
    it("Calcular desglose por día cuando la estadía cruza varios días", () => {
        const tarifa = new Tarifa();
        tarifa.registrarHoraIngreso("2025-09-11T10:30:00");
        tarifa.registrarHoraSalida("2025-09-13T12:30:00");

        const desgloses = tarifa.calcularDesglosePorDia();

        expect(desgloses.length).toBe(3);
        expect(desgloses[0]).toEqual({ dia: "11/9/2025", horas: 14, tarifa: 50 });
        expect(desgloses[1]).toEqual({ dia: "12/9/2025", horas: 24, tarifa: 50 });
        expect(desgloses[2]).toEqual({ dia: "13/9/2025", horas: 13, tarifa: 50 });
    });
});