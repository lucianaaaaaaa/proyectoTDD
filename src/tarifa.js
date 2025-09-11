class Tarifa {
    constructor() {
        this.ticketPerdido = false; 
        this.penalidad = 80;
        this.horaIngreso = null; 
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

    registrarHoraIngreso(hora) {
        this.horaIngreso = hora;
        return `Hora de ingreso registrada: ${this.horaIngreso}`; 
    }

    mostrarHoraIngreso() {
        return `Hora de ingreso: ${this.horaIngreso}`;
    } 
}

export default Tarifa;