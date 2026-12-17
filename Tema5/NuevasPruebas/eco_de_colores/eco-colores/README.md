# Eco de Colores - proyecto del alumnado

**Duracion prevista:** 100 minutos. **Archivo editable:** `script.js`.

Plantilla de trabajo, **no un juego terminado**. HTML y CSS estan preparados; los bloques `TODO 1` a `TODO 18` de `script.js` estan sin hacer, asi que las pruebas fallaran hasta que los implementes.

## Reglas del juego (tipo "Simon dice")
- Escribes un alias (validado con una expresion regular) y pulsas Jugar.
- El juego ilumina una secuencia de colores; despues la repites con el raton o con las teclas 1 a 4.
- Cada ronda anade un color mas. Se gana al superar la ronda 5.
- Tienes 3 vidas: si fallas, pierdes una y se repite la misma secuencia.
- Al terminar se guarda tu puntuacion en LocalStorage (top 3).

## Ejecucion
- Logica pura: `npm test`
- Interfaz: `python3 -m http.server 8000` y abrir `http://localhost:8000`

## Importante
- Mantener nombres de funciones, parametros y valores de retorno.
- Se pueden anadir funciones auxiliares; no modificar `index.html`, `styles.css` ni las pruebas.
