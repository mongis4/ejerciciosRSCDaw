# ⛰️ Mendi Rutas — Ejercicio de arrays, objetos, DOM y estilos

## Archivos

| Archivo | ¿Lo tocas? | Qué tiene |
|---|---|---|
| `index.html` | No | Toda la página, con sus `id` ya puestos |
| `estilos.css` | No (pero léelo) | Variables CSS, modo oscuro, clases `.hecha`, `.destacada`, `.activa`… |
| `datos.js` | No (puedes añadir rutas) | Array `rutas`: objetos con arrays dentro (`etiquetas`) y arrays de objetos (`valoraciones`) |
| `rutas.js` | **Sí** | 19 TODO para completar |

Abre `index.html` en el navegador con la consola abierta (F12). Al principio no se ve ninguna tarjeta: es normal.

## Qué practicas

- **map**: pasar datos a HTML (tarjetas, etiquetas, chips, estadísticas)
- **filter**: filtros combinados, borrar, limpiar etiquetas vacías
- **reduce**: medias, sumas, máximos, contar por grupos, quedarte con "el mejor"
- **find / some / includes / sort / localeCompare / split / trim**
- **Recorrer objetos**: `Object.entries`, `Object.keys`, `Object.values`, `acc[clave]`
- **Estructuras anidadas**: arrays dentro de objetos y objetos dentro de arrays
- **DOM**: `innerHTML`, delegación de eventos, `closest`, `dataset`, selectores de atributo `[data-id="3"]`
- **Estilos desde JS**: `classList.toggle`, clases según el estado, `style.width` en barras, variables CSS con `setProperty`

## Orden recomendado

1. **TODO 1, 2, 8, 9**: ya verás las tarjetas con estrellas, etiquetas y barra de desnivel.
2. **TODO 3**: los filtros y el orden empiezan a funcionar.
3. **TODO 4, 5, 10, 11**: panel de estadísticas y gráfico por provincia.
4. **TODO 6, 12, 15**: chips de etiquetas que filtran.
5. **TODO 14**: marcar como hecha, borrar y valorar.
6. **TODO 7, 16**: formulario para añadir rutas.
7. **TODO 13, 17, 18, 19**: limpiar filtros, tamaño de las tarjetas, modo oscuro y destacar.

★ = fácil · ★★ = medio · ★★★ = tipo examen

## Cómo saber si lo tienes bien

Puedes probar las funciones de datos en la consola antes de pintar nada:

```js
mediaValoraciones(rutas[0])   // 4.7
mediaValoraciones(rutas[6])   // 0   (Monte Ulia no tiene votos)
desnivelMaximo(rutas)         // 1200
calcularEstadisticas(rutas)   // { total: 14, kmTotales: 151.5, desnivelTotal: 8300, hechas: 3, kmMedios: 10.8 }
contarPorProvincia(rutas)     // { Bizkaia: 4, Gipuzkoa: 5, Araba: 2, Nafarroa: 3 }
etiquetasUnicas(rutas).length // 14
siguienteId()                 // 15
```

Comprobaciones en la página:

- Al inicio el contador dice **"14 de 14 rutas"**.
- Pulsa el chip **#cascada** y te deben quedar **2 rutas**. Vuelve a pulsarlo y vuelven las 14.
- **Gipuzkoa + Difícil** → Txindoki y Aizkorri.
- **Ordenar por valoración** → la primera es una ruta con media 5.
- **Destacar la mejor valorada** (sin filtros) → *Flysch de Zumaia*. ¿Por qué no sale *Itxina*, que también tiene un 5? Piensa en cómo funciona tu reduce cuando hay un empate.
- Añade una ruta con etiquetas `"Playa, , VISTAS "` → debe guardar `["playa", "vistas"]`.
- Borra una ruta, añade otra y comprueba que el id no se repite.

## Errores típicos que te van a salir (avisado quedas)

- Leer `.value` **fuera** de la función, que se queda con el valor inicial.
- Olvidar el `Number()`: `"10" > "9"` da `false` porque compara textos.
- `toFixed()` devuelve **texto**.
- `sort()` cambia el array original. Aquí no pasa nada porque ordenas lo que devuelve `filter`.
- En el reduce, olvidar el **valor inicial** o el **`return acc`**.
- Botones dentro de un `<form>` sin `type="button"`, que recargan la página. En este HTML ya están bien puestos; fíjate en ellos.

## Retos extra (cuando acabes)

1. Guardar `rutas` en `localStorage` y cargarlas al abrir la página.
2. Un filtro para ver solo las rutas con valoración media ≥ 4.
3. Una estadística más: la **etiqueta más repetida** (reduce que cuente + buscar el máximo).
4. Un botón por tarjeta para **editar** los km y que se actualicen las barras.
