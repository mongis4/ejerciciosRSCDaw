// 🔒 API EXTERNA DE OTRA EMPRESA — NO SE PUEDE MODIFICAR
// Devuelve los datos en SU formato, o null si no conoce el dispositivo.
//   coords:   string "lat,lng"
//   batt:     de 0 a 1  (0.82 = 82 %)
//   speedMph: millas por hora
//   ts:       timestamp Unix en SEGUNDOS
export class LegacyGpsApi {
  #data = {
    "SCO-1": { device: "SCO-1", coords: "43.2630,-2.9350", batt: 0.15, speedMph: 0, ts: 1763366400 },
    "SCO-2": { device: "SCO-2", coords: "43.2611,-2.9402", batt: 0.82, speedMph: 10, ts: 1763366460 },
    "MOT-1": { device: "MOT-1", coords: "43.2590,-2.9230", batt: 0.64, speedMph: 25, ts: 1763366520 },
  };

  fetchStatus(deviceCode) {
    return this.#data[deviceCode] ?? null;
  }
}
