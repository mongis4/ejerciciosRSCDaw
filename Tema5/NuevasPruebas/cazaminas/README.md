# Cazaminas - proyecto del alumnado

**Duracion prevista:** 100 minutos. **Archivo editable:** `script.js`.

Plantilla de trabajo, **no un juego terminado**. HTML y CSS estan preparados; los bloques `TODO 1` a `TODO 17` de `script.js` estan sin hacer, asi que las pruebas fallaran hasta que los implementes.

## Reglas provisionales del juego
- Tablero con casillas ocultas y un numero fijo de minas segun el nivel (facil, medio, dificil).
- Clic izquierdo abre una casilla; clic derecho pone o quita una bandera.
- La primera casilla que se abre nunca tiene mina. Las minas se colocan en ese momento.
- Una casilla abierta muestra cuantas minas hay a su alrededor; si no hay ninguna, se abren sus vecinas en cascada.
- Se gana al abrir todas las casillas sin mina; se pierde al abrir una mina.
- Atajos de teclado: `R` reinicia, `1` `2` `3` cambian de nivel.

## Ejecucion local
- Pruebas de logica (solo Node.js): `npm test`
- Interfaz: `python3 -m http.server 8000` y abrir `http://localhost:8000`

## Importante
- Mantener los nombres de funciones, parametros y valores de retorno especificados.
- Se pueden anadir funciones auxiliares, pero no modificar `index.html`, `styles.css` ni las pruebas.
- Las pruebas publicas cubren solo una parte; las de correccion incluyen mas casos.
