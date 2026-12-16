/**
 * ====================================================================
 * EXAMEN PRÁCTICO UT4 - PARTE 1 (3,33 Puntos / ~30 minutos)
 * Archivo: ejercicio1.js
 * Tema: Sistema de Citas Médicas (Patrones de Diseño y Arrays)
 * ====================================================================
 * 
 * INSTRUCCIONES:
 * Resuelve las secciones indicadas con // TODO.
 * Dispones de casos de prueba al final para verificar tu solución.
 */

"use strict";

// ====================================================================
// BLOQUE 1: MODELO Y FACTORÍA DE CITAS - 1,25 pts
// ====================================================================

// Clase Base
class CitaMedica {
    constructor(id, paciente, especialista) {
        this.id = id;
        this.paciente = paciente;
        this.especialista = especialista;
        this.fechaCreacion = new Date();
    }

    obtenerDetalles() {
        throw new Error("El método obtenerDetalles() debe ser implementado por la subclase.");
    }
}

// Modalidad presencial (Tarifa base: 50€)
class CitaPresencial extends CitaMedica {
    constructor(id, paciente, especialista, consulta) {
        super(id, paciente, especialista);
        this.tipo = "Presencial";
        this.consulta = consulta;
        this.tarifa = 50;
    }

    obtenerDetalles() {
        // TODO: Componer la descripción identificativa de la cita presencial
        return "";
    }
}

// Modalidad telemática (Tarifa base: 30€)
class CitaTelematica extends CitaMedica {
    constructor(id, paciente, especialista, plataforma) {
        super(id, paciente, especialista);
        this.tipo = "Telematica";
        this.plataforma = plataforma;
        this.tarifa = 30;
    }

    obtenerDetalles() {
        // TODO: Componer la descripción identificativa de la videoconsulta
        return "";
    }
}

// Factoría de instanciación
class CitaFactory {
    /**
     * Construcción polimórfica de citas.
     * Pistas:
     * - Debe admitir modalidades "presencial" y "telematica" de forma flexible.
     * - El parámetro 'datoExtra' representará la consulta física o el enlace telemático según el caso.
     * - Si la modalidad solicitada no está concertada, abortar con una excepción explicativa.
     */
    static crear(tipo, id, paciente, especialista, datoExtra) {
        // TODO: Instanciación polimórfica según la modalidad solicitada
        return null;
    }
}


// ====================================================================
// BLOQUE 2: GESTOR REACTIVO DE CITAS - 1,25 pts
// ====================================================================

class GestorCitasMedicas extends EventTarget {
    #citas = [];

    constructor() {
        super();
    }

    /**
     * Pistas:
     * - Generar la cita delegando en la factoría correspondiente.
     * - Custodiar la cita en el histórico privado.
     * - Notificar a los observadores el suceso "citaProgramada", propagando la cita creada.
     */
    programarCita(tipo, id, paciente, especialista, datoExtra) {
        // TODO: Procesar la cita, archivarla y emitir la notificación reactiva
        return null;
    }

    get citas() {
        return [...this.#citas];
    }

    // ================================================================
    // BLOQUE 3: CONSULTAS SOBRE EL REGISTRO - 0,83 pts
    // ================================================================

    filtrarPorEspecialista(especialista) {
        // TODO: Extraer las citas adscritas al facultativo solicitado
        return [];
    }

    calcularFacturacionTotal() {
        // TODO: Totalizar el importe económico de las tarifas de todas las citas del sistema
        return 0;
    }
}


// ====================================================================
// PRUEBAS DE AUTO-EVALUACIÓN (Descomenta y ejecuta al completar tu código)
// ====================================================================
console.log("=== Comprobando Ejercicio 1 ===");

const gestor = new GestorCitasMedicas();

// Observador 1: Simula envío de SMS al paciente
gestor.addEventListener("citaProgramada", (e) => {
    const c = e.detail;
    console.log(`📱 [SMS Paciente]: Hola ${c.paciente}, su cita ${c.tipo} (${c.id}) ha sido confirmada.`);
});

// Observador 2: Registro en consola de administración
gestor.addEventListener("citaProgramada", (e) => {
    console.log(`📋 [Auditoría]: ${e.detail.obtenerDetalles()}`);
});

// Descomenta las siguientes líneas para validar tu solución:
/*
try {
    gestor.programarCita("presencial", "CIT-001", "Lucía Gómez", "Dra. Ramos (Cardiología)", "Consulta 203");
    gestor.programarCita("telematica", "CIT-002", "Marcos Ruiz", "Dr. Benito (Dermatología)", "https://salud.rioja/meet-002");
    gestor.programarCita("presencial", "CIT-003", "Elena Santos", "Dra. Ramos (Cardiología)", "Consulta 203");

    console.log("\n--- Comprobando Consultas ---");
    const citasCardiologia = gestor.filtrarPorEspecialista("Dra. Ramos (Cardiología)");
    console.log(`Citas con Dra. Ramos (esperado: 2) -> Resultado: ${citasCardiologia.length}`);

    const totalFacturado = gestor.calcularFacturacionTotal();
    console.log(`Facturación Total (esperado: 130€) -> Resultado: ${totalFacturado}€`);
    
} catch (error) {
    console.error("Error detectado:", error.message);
}
*/
