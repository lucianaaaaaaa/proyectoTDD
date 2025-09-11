class Tarifa {
    constructor() {
        this.ticketPerdido = false; 
        this.penalidad = 80;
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
}

export default Tarifa;