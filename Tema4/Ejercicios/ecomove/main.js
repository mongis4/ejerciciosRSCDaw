// ============================================================
//  PRUEBAS DEL EXAMEN — NO MODIFICAR (salvo para comentar bloques)
//  Ejecuta:  node main.js
// ============================================================
import { FleetManager } from "./src/core/FleetManager.js";
import { VehicleFactory } from "./src/vehicles/VehicleFactory.js";
import { Scooter } from "./src/vehicles/Scooter.js";
import { Moto } from "./src/vehicles/Moto.js";
import { LegacyGpsApi } from "./src/telemetry/LegacyGpsApi.js";
import { TelemetryAdapter } from "./src/telemetry/TelemetryAdapter.js";
import { totalRevenue, revenueByType, topUsers } from "./src/reports/reports.js";

let ok = 0;
let fail = 0;
// check(descripción, () => valorObtenido, valorEsperado)
const check = (desc, fn, expected) => {
  let actual;
  try {
    actual = fn();
  } catch (e) {
    fail++;
    console.log(`❌ ${desc}\n     lanzó un error: ${e.message}`);
    return;
  }
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  pass ? ok++ : fail++;
  console.log(`${pass ? "✅" : "❌"} ${desc}${pass ? "" : `\n     esperado: ${JSON.stringify(expected)}\n     obtenido: ${JSON.stringify(actual)}`}`);
};
// expectError(descripción, () => códigoQueDebeFallar, "texto que debe contener el mensaje")
const expectError = (desc, fn, textPart) => {
  try {
    fn();
    fail++;
    console.log(`❌ ${desc}\n     esperaba un error que contuviera "${textPart}" y no se lanzó ninguno`);
  } catch (e) {
    const pass = e.message.includes(textPart);
    pass ? ok++ : fail++;
    console.log(`${pass ? "✅" : "❌"} ${desc}${pass ? "" : `\n     esperaba "${textPart}" y el mensaje fue: "${e.message}"`}`);
  }
};
// step: código de preparación; si falla, avisa y sigue
const step = (desc, fn) => {
  try {
    return fn();
  } catch (e) {
    console.log(`⚠️  Preparación "${desc}" falló: ${e.message}`);
  }
};
const section = (title) => console.log(`\n===== ${title} =====`);

// ---------- PARTE 1: Singleton ----------
section("PARTE 1 · Singleton FleetManager");
const fleet = step("crear fleet", () => FleetManager.getInstance());
check("getInstance() devuelve siempre la misma instancia", () => FleetManager.getInstance() === fleet, true);
expectError("new FleetManager() lanza error si ya existe", () => new FleetManager(), "getInstance");

// ---------- PARTE 2: Vehículos + Factory ----------
section("PARTE 2 · Vehículos y Factory");
const factory = new VehicleFactory();
const s1 = step("crear s1", () => factory.create("scooter", "Xiaomi Pro 2"));
const s2 = step("crear s2", () => factory.create("Scooter", "Segway Max"));
const b1 = step("crear b1", () => factory.create("bike", "Orbea Urban"));
const m1 = step("crear m1", () => factory.create("MOTO", "Silence S01"));
check("IDs con prefijo y contador por tipo", () => [s1.id, s2.id, b1.id, m1.id], ["SCO-1", "SCO-2", "BIK-1", "MOT-1"]);
check("La factory crea instancias de la clase correcta", () => [s1 instanceof Scooter, m1 instanceof Moto], [true, true]);
check("getType() de cada vehículo", () => [s1.getType(), b1.getType(), m1.getType()], ["scooter", "bike", "moto"]);
expectError("Tipo desconocido lanza error", () => factory.create("patinete", "X"), "desconocido");
check("Precio scooter 10 min (1 € desbloqueo + 0,25 €/min)", () => s1.calculatePrice(10), 3.5);
check("Precio bike 45 min (0,10 €/min)", () => b1.calculatePrice(45), 4.5);
check("Precio moto 5 min (mínimo 10 min a 0,40 €)", () => m1.calculatePrice(5), 4);
check("Precio moto 90 min (-10 % si pasa de 60 min)", () => m1.calculatePrice(90), 32.4);
check("El precio es number, no string", () => typeof s1.calculatePrice(7), "number");

step("añadir vehículos a la flota", () => [s1, s2, b1, m1].forEach((v) => fleet.addVehicle(v)));
expectError("addVehicle con id repetido lanza error", () => fleet.addVehicle(s1), "ya existe");
check("getVehicle('BIK-1') devuelve la bici", () => fleet.getVehicle("BIK-1") === b1, true);
check("getVehicle('XXX') devuelve null", () => fleet.getVehicle("XXX"), null);

// ---------- PARTE 3: Adapter ----------
section("PARTE 3 · Adapter de telemetría");
const telemetry = new TelemetryAdapter(new LegacyGpsApi());
const t = step("leer telemetría SCO-2", () => telemetry.getTelemetry("SCO-2")) ?? {};
check("Coordenadas como números", () => [t.lat, t.lng], [43.2611, -2.9402]);
check("Batería en % entero (0.82 → 82)", () => t.battery, 82);
check("Velocidad en km/h con 1 decimal (10 mph → 16.1)", () => t.speedKmh, 16.1);
check("updatedAt es un Date correcto", () => t.updatedAt instanceof Date && t.updatedAt.toISOString(), "2025-11-17T08:01:00.000Z");
expectError("Vehículo sin GPS lanza error", () => telemetry.getTelemetry("BIK-1"), "Sin datos");
check("syncTelemetry() devuelve cuántos actualizó", () => fleet.syncTelemetry(telemetry), 3);
check("SCO-1 tiene ahora batería 15 y ubicación", () => [s1.battery, s1.location], [15, { lat: 43.263, lng: -2.935 }]);
check("getAvailable() excluye SCO-1 (batería < 20)", () => fleet.getAvailable().map((v) => v.id), ["SCO-2", "BIK-1", "MOT-1"]);

// ---------- PARTE 4: Alquileres ----------
section("PARTE 4 · Alquileres");
expectError("No se puede alquilar SCO-1 (poca batería)", () => fleet.startRental("SCO-1", "ana", 0), "no se puede alquilar");
expectError("No se puede alquilar un vehículo que no existe", () => fleet.startRental("ZZZ-9", "ana", 0), "no existe");
step("ana alquila SCO-2", () => fleet.startRental("SCO-2", "ana", 0));
expectError("No se puede alquilar un vehículo ocupado", () => fleet.startRental("SCO-2", "luis", 5), "no se puede alquilar");
step("luis alquila BIK-1", () => fleet.startRental("BIK-1", "luis", 10));
step("ana alquila MOT-1", () => fleet.startRental("MOT-1", "ana", 20));
check("Ocupados mientras están alquilados", () => fleet.getAvailable().map((v) => v.id), []);
check("endRental SCO-2 a los 10 min", () => fleet.endRental("SCO-2", 10), { vehicleId: "SCO-2", type: "scooter", user: "ana", minutes: 10, price: 3.5 });
check("endRental BIK-1", () => fleet.endRental("BIK-1", 55), { vehicleId: "BIK-1", type: "bike", user: "luis", minutes: 45, price: 4.5 });
check("endRental MOT-1", () => fleet.endRental("MOT-1", 110), { vehicleId: "MOT-1", type: "moto", user: "ana", minutes: 90, price: 32.4 });
expectError("endRental sin alquiler activo lanza error", () => fleet.endRental("SCO-2", 20), "no tiene alquiler activo");
step("marta alquila y devuelve SCO-2", () => {
  fleet.startRental("SCO-2", "marta", 200);
  fleet.endRental("SCO-2", 207);
});
check("SCO-2 vuelve a estar libre", () => s2.available, true);
check("El historial tiene 4 alquileres", () => fleet.getHistory().length, 4);
step("intentar modificar el historial desde fuera", () => fleet.getHistory().push("trampa"));
check("getHistory() devuelve una copia", () => fleet.getHistory().length, 4);

// ---------- PARTE 5: Informes ----------
section("PARTE 5 · Informes (funciones)");
const history = step("obtener historial", () => fleet.getHistory()) ?? [];
check("totalRevenue", () => totalRevenue(history), 43.15);
check("revenueByType", () => revenueByType(history), { scooter: 6.25, bike: 4.5, moto: 32.4 });
check("topUsers(history, 2)", () => topUsers(history, 2), [{ user: "ana", total: 35.9 }, { user: "luis", total: 4.5 }]);
check("totalRevenue([]) → 0", () => totalRevenue([]), 0);
check("removeVehicle existente → true", () => fleet.removeVehicle("SCO-1"), true);
check("removeVehicle otra vez → false", () => fleet.removeVehicle("SCO-1"), false);

console.log(`\nResultado: ${ok} correctas, ${fail} fallidas de ${ok + fail}`);
