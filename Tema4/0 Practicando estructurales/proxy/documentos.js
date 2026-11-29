// 🔒 OBJETO REAL (no se puede modificar)
class DocumentoPesado {
  constructor(nombre) {
    this.nombre = nombre;
    console.log(`⏳ Cargando ${nombre} (50 MB)...`); // ← simula la descarga lenta
    this.paginas = nombre.length * 10;
  }
  getNombre() {
    return this.nombre;
  }
  mostrar() {
    return `📄 ${this.nombre}: ${this.paginas} páginas`;
  }
}

// TODO: la clase DocumentoProxy
//   mismos métodos que DocumentoPesado: getNombre() y mostrar()
//   + estaCargado() → true / false

class DocumentoProxy {
  constructor(nombre) {
    this.nombre = nombre;
    this.real = null; // todavía no se ha descargado
  }
  getNombre() {
    return this.nombre;
  }

  mostrar() {
    if (!this.real) {
      this.real = new DocumentoPesado(this.nombre); // solo la PRIMERA vez
    }
    return this.real.mostrar(); // a partir de ahí, reutiliza el mismo
  }
  estaCargado() {
    return this.real !== null;
  }
}

// ---- Pruebas ----
const docs = [
  new DocumentoProxy("Temario.pdf"),
  new DocumentoProxy("Examen.pdf"),
  new DocumentoProxy("Notas.pdf"),
];

console.log(docs.map((d) => d.getNombre()).join(", "));
// Temario.pdf, Examen.pdf, Notas.pdf        ← ¡sin ningún "⏳ Cargando"!

console.log(docs[1].mostrar());
// ⏳ Cargando Examen.pdf (50 MB)...
// 📄 Examen.pdf: 100 páginas

console.log(docs[1].mostrar());
// 📄 Examen.pdf: 100 páginas                ← no vuelve a cargar

console.log(docs.filter((d) => d.estaCargado()).length); // 1
