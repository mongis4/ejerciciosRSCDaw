# Simulacro de examen DWEC · Patrones creacionales + Adapter

**EcoMove** · Gestión de una flota de vehículos eléctricos de alquiler

⏱️ **Tiempo máximo: 1 h 30 min** · Puntuación: **10 puntos** · Puedes usar apuntes.

---

## Contexto

EcoMove alquila **patinetes, bicis y motos** por minutos en Bilbao. Te piden el núcleo del sistema:

- Un **gestor único de la flota** → **Singleton**
- Una forma centralizada de **crear vehículos** con id automático → **Factory**
- Integrar la **API de GPS de otra empresa**, que devuelve los datos en otro formato → **Adapter**
- **Alquileres** y **funciones de informes** con arrays y objetos.

El tiempo se simula con **números de minuto** (`startMinute`, `endMinute`): no hace falta usar `Date` para los alquileres.

---

## Estructura de archivos

```
ecomove/
├── package.json                  ✅ dado ("type": "module")
├── main.js                       ✅ dado — PRUEBAS, no modificar
└── src/
    ├── core/
    │   └── FleetManager.js       ✏️ Partes 1, 3.2 y 4
    ├── vehicles/
    │   ├── Vehicle.js            ✅ dado (clase base)
    │   ├── Bike.js               ✅ dado (EJEMPLO a imitar)
    │   ├── Scooter.js            ✏️ Parte 2
    │   ├── Moto.js               ✏️ Parte 2
    │   └── VehicleFactory.js     ✏️ Parte 2
    ├── telemetry/
    │   ├── LegacyGpsApi.js       🔒 API externa, NO se toca
    │   └── TelemetryAdapter.js   ✏️ Parte 3
    └── reports/
        └── reports.js            ✏️ Parte 5
```

Ejecuta las pruebas con `node main.js`. Cada prueba sale como ✅ o ❌, y si una falla las demás siguen ejecutándose. **Hazlo en orden**, porque las partes dependen unas de otras.

---

## Parte 1 · Singleton `FleetManager` (2 puntos) · ~15 min

`FleetManager` guarda todos los vehículos. Solo puede existir **una** instancia en toda la aplicación.

1. `static getInstance()` crea la instancia la primera vez y después devuelve **siempre la misma**.
2. Si se hace `new FleetManager()` cuando ya existe una instancia, se lanza `Error("Usa FleetManager.getInstance()")`.
3. Los vehículos se guardan en un **`Map` id → vehículo**. Implementa `addVehicle`, `getVehicle` y `removeVehicle` (los detalles están en los TODO).
4. `getAvailable()` devuelve un array con los vehículos cuyo `canBeRented()` sea `true`.

> 💡 **Pistas:** un atributo `static` que guarde la instancia. Para convertir los valores de un `Map` en array: `[...map.values()]`. Recuerda: `has` para comprobar, `get` para obtener, `delete` para borrar (y `delete` ya devuelve `true`/`false`).

---

## Parte 2 · Vehículos y Factory (2,5 puntos) · ~25 min

### 2.1 y 2.2 · `Scooter` y `Moto`
Las dos heredan de `Vehicle`. **Copia la estructura de `Bike.js`** y cambia las reglas:

| | Precio/min | Extra | Batería mín. | `getType()` |
|---|---|---|---|---|
| Bike (dada) | 0,10 € | — | 0 % | `"bike"` |
| **Scooter** | 0,25 € | +1 € de desbloqueo por alquiler | 20 % | `"scooter"` |
| **Moto** | 0,40 € | mínimo 10 min facturados; −10 % si dura **más de** 60 min | 30 % | `"moto"` |

Ejemplos: scooter 10 min → **3.5**; moto 5 min → **4** (se cobran 10); moto 90 min → 36 × 0,9 = **32.4**.

> ⚠️ `toFixed(2)` devuelve un **string**. El precio tiene que ser un `Number`.

### 2.3 · `VehicleFactory`
- `create(type, model)` crea el vehículo adecuado, **sin importar mayúsculas** (`"MOTO"` vale).
- El id se genera solo, con **prefijo + contador propio de cada tipo**: `SCO-1`, `SCO-2`, `BIK-1`, `MOT-1`…
- Si el tipo no existe → `Error("Tipo de vehículo desconocido: <type>")`.
- Los tipos se guardan en un **objeto o `Map`** (tipo → { clase, prefijo }), **no** con `switch` ni `if` encadenados.

> 💡 **Pista:** en un objeto puedes guardar **una clase como valor** y luego hacer `new` con ella: `const C = tabla[clave].cls; new C(id, model)`.

---

## Parte 3 · Adapter de telemetría (2 puntos) · ~20 min

La API `LegacyGpsApi` **no se puede modificar**. Devuelve esto:

```js
{ device: "SCO-2", coords: "43.2611,-2.9402", batt: 0.82, speedMph: 10, ts: 1763366460 }
```

Nuestro sistema necesita esto otro:

```js
{ lat: 43.2611, lng: -2.9402, battery: 82, speedKmh: 16.1, updatedAt: Date }
```

### 3.1 · `TelemetryAdapter`
- Recibe la API **por el constructor**. No la crea él (las pruebas le pasan `new LegacyGpsApi()`).
- `getTelemetry(vehicleId)` hace las conversiones. Si la API devuelve `null` → `Error("Sin datos de telemetría para <id>")`.

> 💡 **Pistas:** `split(",")` + `map(Number)` · batería 0–1 → % entero con `Math.round` · 1 mph = 1.609344 km/h · `ts` está en **segundos** y `new Date()` espera **milisegundos**.

### 3.2 · `FleetManager.syncTelemetry(telemetry)`
Recorre la flota y, para cada vehículo, actualiza `battery` y `location = { lat, lng }`. Las bicis no tienen GPS, así que el adapter lanzará un error con ellas: **sáltalas sin que el programa se rompa**. Devuelve cuántos vehículos se han actualizado (**3**).

---

## Parte 4 · Alquileres (1,5 puntos) · ~15 min

En `FleetManager`:
- `startRental(vehicleId, user, startMinute)`: valida (no existe / no se puede alquilar), marca el vehículo como no disponible y guarda el alquiler activo en un **`Map`**.
- `endRental(vehicleId, endMinute)`: valida que haya un alquiler activo, calcula los minutos y **pide el precio al vehículo** (polimorfismo: nada de `if (tipo === ...)`). Guarda en el historial, libera el vehículo, borra el alquiler activo y devuelve `{ vehicleId, type, user, minutes, price }`.
- `getHistory()`: devuelve una **copia** del historial.

> ⚠️ Revisa el orden: cualquier línea que pongas después de un `throw` no se ejecuta.

---

## Parte 5 · Informes con funciones (1,5 puntos) · ~15 min

En `reports.js`, **funciones flecha sin bucles** (`reduce`, `map`, `sort`, `slice`…):
- `totalRevenue(history)` → `43.15`
- `revenueByType(history)` → `{ scooter: 6.25, bike: 4.5, moto: 32.4 }`
- `topUsers(history, n)` → `[{ user: "ana", total: 35.9 }, { user: "luis", total: 4.5 }]`

> ⚠️ Una arrow function con `{ }` necesita `return`. En `reduce`, devuelve siempre el acumulador.

---

## Parte 6 · Preguntas de análisis (0,5 puntos) · ~5 min

Contesta en 2–4 líneas cada una, en un comentario al final de `main.js` o en un `.txt`:

1. ¿Por qué tiene sentido que `FleetManager` sea Singleton y `VehicleFactory` no lo necesite? ¿Qué problema da un Singleton a la hora de hacer pruebas?
2. Si mañana EcoMove cambia de proveedor de GPS, ¿qué archivos tendrías que tocar y cuáles no? ¿Por qué?
3. Para añadir un nuevo tipo `"car"`, ¿qué archivos tocas? ¿Qué principio SOLID se cumple (o no) con tu factory?

---

## Rúbrica (10 puntos)

| Parte | Criterio | Puntos |
|---|---|---|
| **1. Singleton** (2) | `getInstance()` devuelve siempre la misma instancia | 0,5 |
| | `new` directo lanza error si ya existe la instancia | 0,5 |
| | `Map` usado correctamente (`has`/`get`/`set`/`delete`), duplicados, `null`, `getAvailable` | 1 |
| **2. Vehículos + Factory** (2,5) | `Scooter` y `Moto` heredan bien (`super`, `getType`, `getMinBattery`) | 0,75 |
| | `calculatePrice` correcto (desbloqueo, mínimo, descuento, `Number` con 2 decimales) | 0,75 |
| | Factory con objeto/Map de tipos, sin `switch`, insensible a mayúsculas, error en tipo desconocido | 0,5 |
| | Ids con prefijo y contador independiente por tipo | 0,5 |
| **3. Adapter** (2) | Recibe la API por constructor (no hace `new` dentro) | 0,5 |
| | Conversiones correctas: coords, batería, km/h, fecha | 1 |
| | Error cuando no hay datos | 0,25 |
| | `syncTelemetry` actualiza, se salta las bicis sin romper y devuelve el número | 0,25 |
| **4. Alquileres** (1,5) | `startRental`: validaciones, estado y `Map` de activos | 0,75 |
| | `endRental` + `getHistory`: precio polimórfico, historial, liberar, copia | 0,75 |
| **5. Informes** (1,5) | Cada función correcta, con flechas y sin bucles (0,5 cada una) | 1,5 |
| **6. Análisis** (0,5) | Respuestas razonadas | 0,5 |

**Penalizaciones** (máx. −1): código que no arranca por imports mal escritos (ruta o `.js`) −0,5 · modificar `LegacyGpsApi.js` o `main.js` para que pasen las pruebas −0,5 · confundir `this.x` con un parámetro de forma que rompa algo −0,25.

> Que salgan todos los ✅ en `main.js` es el **70 %** de la nota. El resto es cómo está hecho: patrones bien aplicados, nombres claros y nada de lógica duplicada.

---

## Al terminar

Pásame tus archivos (o pégame el código) aunque no esté completo, junto con la última línea de `node main.js` (`Resultado: X correctas...`). Te lo corrijo con la rúbrica.
