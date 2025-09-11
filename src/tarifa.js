class Tarifa {
    constructor() {
        this.ticketPerdido = false; 
        this.penalidad = 80;
        this.horaIngreso = null; 
        this.horaSalida = null;
        this.tarifaPorHora = 10;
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

    registrarHoraSalida(hora) {
        if(hora <= this.horaIngreso){
            return "Error: La hora de salida no puede ser anterior o igual a la hora de ingreso.";
        }else{
            this.horaSalida = hora;
            return `Hora de salida registrada: ${this.horaSalida}`;
        }
    }

    mostrarHoraSalida() {
        return `Hora de salida: ${this.horaSalida}`;
    }

    calcularTarifaBase() {
        const [horaIngresoHoras]=this.horaIngreso.split(':').map(Number);
        const [horaSalidaHoras]=this.horaSalida.split(':').map(Number);
        const horasEstacionado = horaSalidaHoras - horaIngresoHoras;
        const tariBase= horasEstacionado * this.tarifaPorHora;
        return `Tarifa base: Bs ${tariBase}`;
    }
}

export default Tarifa;