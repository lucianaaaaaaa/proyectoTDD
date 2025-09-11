class Tarifa {
    constructor() {
        this.ticketPerdido = false; 
        this.penalidad = 80;
        this.fechaHoraIngreso = null;
        this.fechaHoraSalida = null;
        this.tarifaPorHora = 10;
        this.tarifaNocturnaPorHora = 6;
        this.topeMaximoPorDia = 50;
    }

    indicarPerdido(perdido) {
        this.ticketPerdido = perdido;
        return this.showTarifa();
    }

    showTarifa() {
        if (this.ticketPerdido === true) {
            return "El ticket fue perdido";
        } else {
            return "El ticket no fue perdido";
        }
    }

    mostrarPenalidad() {
        if (this.ticketPerdido === true) {
            return this.penalidad;
        }
    }

    registrarHoraIngreso(fechaHora) {
        this.fechaHoraIngreso = new Date(fechaHora);
        return `Hora de ingreso registrada: ${this.fechaHoraIngreso.toLocaleString()}`; 
    }

    mostrarHoraIngreso() {
        return `Hora de ingreso: ${this.fechaHoraIngreso.toLocaleString()}`;
    }

    registrarHoraSalida(fechaHora) {
        const fechaHoraSalida = new Date(fechaHora);

        if (fechaHoraSalida <= this.fechaHoraIngreso) {
            return "La hora de salida no puede ser anterior o igual a la hora de ingreso.";
        }
        this.fechaHoraSalida = fechaHoraSalida;
        return `Hora de salida registrada: ${this.fechaHoraSalida.toLocaleString()}`;
    }

    mostrarHoraSalida() {
        return `Hora de salida: ${this.fechaHoraSalida.toLocaleString()}`;
    }

    calcularTarifaBase() {
        const diferenciaMilisegundos = this.fechaHoraSalida - this.fechaHoraIngreso;
        const diferenciaHoras = Math.floor(diferenciaMilisegundos / (1000 * 60 * 60));

        let tarifaBase = diferenciaHoras * this.tarifaPorHora;
        if(tarifaBase > this.topeMaximoPorDia) {
            tarifaBase = this.topeMaximoPorDia;
        }
        return `Tarifa base: Bs ${tarifaBase}`;
    }

    calcularTarifaNocturna() {
        const horaIngreso = this.fechaHoraIngreso.getHours();
        const horaSalida = this.fechaHoraSalida.getHours();

        const esIngresoNocturno = horaIngreso >= 22 || horaIngreso < 6;
        const esSalidaNocturna = horaSalida >= 22 || horaSalida < 6;

        if (!esIngresoNocturno || !esSalidaNocturna) {
            return "La tarifa nocturna solo se aplica entre las 22:00 y las 6:00.";
        }

        const diferenciaMilisegundos = this.fechaHoraSalida - this.fechaHoraIngreso;
        const diferenciaHoras = Math.floor(diferenciaMilisegundos / (1000 * 60 * 60)); 

        let tarifaNocturna = diferenciaHoras * this.tarifaNocturnaPorHora;
        if(tarifaNocturna > this.topeMaximoPorDia) {
            tarifaNocturna = this.topeMaximoPorDia;
        }
        return `Tarifa nocturna: Bs ${tarifaNocturna}`;
    }
}

export default Tarifa;