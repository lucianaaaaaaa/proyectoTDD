class Tarifa {
    constructor() {
        this.ticketPerdido = false; 
    }

    indicarPerdido(perdido) {
        this.ticketPerdido = perdido;
        return this.showTarifa(); // Retorna el mensaje directamente
    }

    showTarifa() {
        if (this.ticketPerdido === true) {
            return "El ticket fue perdido";
        } else if (this.ticketPerdido === false) {
            return "El ticket no fue perdido";
        }
    }
}

export default Tarifa;