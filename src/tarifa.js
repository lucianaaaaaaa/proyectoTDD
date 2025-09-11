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

    redondearMonto(monto) {
        return parseFloat(monto.toFixed(2));
    }

    calcularTarifaBase() {
        const diferenciaMilisegundos = this.fechaHoraSalida - this.fechaHoraIngreso;
        const diferenciaHoras = Math.ceil(diferenciaMilisegundos / (1000 * 60 * 60));

        let tarifaBase = diferenciaHoras * this.tarifaPorHora;
        if(tarifaBase > this.topeMaximoPorDia) {
            tarifaBase = this.topeMaximoPorDia;
        }
        const final=this.redondearMonto(tarifaBase);
        return `Tarifa base: Bs ${final.toFixed(2)}`;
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
        const diferenciaHoras = Math.ceil(diferenciaMilisegundos / (1000 * 60 * 60)); 

        let tarifaNocturna = diferenciaHoras * this.tarifaNocturnaPorHora;
        if(tarifaNocturna > this.topeMaximoPorDia) {
            tarifaNocturna = this.topeMaximoPorDia;
        }
        const final=this.redondearMonto(tarifaNocturna);
        return `Tarifa nocturna: Bs ${final.toFixed(2)}`;
    }

    obtenerTextoPenalidad() {
        return this.ticketPerdido ? `Penalidad: ${this.mostrarPenalidad()}` : "";
    }

    obtenerVisibilidadSecciones() {
        return {
            penalidadVisible: this.ticketPerdido,
            ingresoVisible: !this.ticketPerdido,
            salidaVisible: !this.ticketPerdido,
            calcularTarifaVisible: !this.ticketPerdido
        };
    }

    calcularDesgloseHTML() {
        const desgloses = this.calcularDesglosePorDia();
        if (desgloses.length <= 1) {
            return "";
        }

        let html = "<h3>Desglose por día:</h3>";
        desgloses.forEach(({ dia, horas, tarifa }) => {
            html += `<p>Día: ${dia}, Horas: ${horas}, Tarifa: Bs ${tarifa.toFixed(2)}</p>`;
        });
        return html;
    }

    determinarSeccionesVisibles() {
        if (this.ticketPerdido) {
            return {
                penalidadVisible: true,
                ingresoVisible: false,
                salidaVisible: false,
                calcularTarifaVisible: false
            };
        } else {
            return {
                penalidadVisible: false,
                ingresoVisible: true,
                salidaVisible: true,
                calcularTarifaVisible: true
            };
        }
    }

    calcularTarifaPorHorario() {
        const horaIngreso = this.fechaHoraIngreso.getHours();
        const horaSalida = this.fechaHoraSalida.getHours();
        const esIngresoNocturno = horaIngreso >= 22 || horaIngreso < 6;
        const esSalidaNocturna = horaSalida >= 22 || horaSalida < 6;

        if (esIngresoNocturno && esSalidaNocturna) {
            return this.calcularTarifaNocturna();
        } else {
            return this.calcularTarifaBase();
        }
    }

    calcularDesglosePorDia() {
        const inicio = new Date(this.fechaHoraIngreso);
        const fin = new Date(this.fechaHoraSalida);

        const desgloses = [];
        let total = 0;

        while (inicio < fin) {
            const siguienteDia = new Date(inicio);
            siguienteDia.setDate(inicio.getDate() + 1);
            siguienteDia.setHours(0, 0, 0, 0);

            const finDia = siguienteDia < fin ? siguienteDia : fin;
            const horas = Math.ceil((finDia - inicio) / (1000 * 60 * 60));

            let tarifaDia = 0;
            for (let hora = inicio.getHours(); hora < inicio.getHours() + horas; hora++) {
                const horaNormalizada = hora % 24;
                if (horaNormalizada >= 22 || horaNormalizada < 6) {
                    tarifaDia += this.tarifaNocturnaPorHora;
                } else {
                    tarifaDia += this.tarifaPorHora;
                }
            }

            if (tarifaDia > this.topeMaximoPorDia) {
                tarifaDia = this.topeMaximoPorDia;
            }

            desgloses.push({
                dia: inicio.toLocaleDateString("es-ES"),
                horas,
                tarifa: this.redondearMonto(tarifaDia)
            });

            total += tarifaDia;
            inicio.setDate(inicio.getDate() + 1);
            inicio.setHours(0, 0, 0, 0);
        }

        return desgloses;
    }
}

export default Tarifa;