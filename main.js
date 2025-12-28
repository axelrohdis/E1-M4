
class Libro {
    constructor(titulo, autor, estado) {
      this.titulo = titulo;
      this.autor = autor;
      this.estado = estado;
    }
  
    mostrarInfo() {
      console.log(
        `El libro "${this.titulo}" de ${this.autor} se encuentra ${this.estado}.`
      );
    }
  
    prestar() {
      if (this.estado === "Disponible") {
        this.estado = "Prestado";
        console.log(`Has prestado el libro "${this.titulo}".`);
      } else {
        console.log(`El libro "${this.titulo}" ya está prestado.`);
      }
    }
  
    devolver() {
      if (this.estado === "Prestado") {
        this.estado = "Disponible";
        console.log(`Has devuelto el libro "${this.titulo}".`);
      } else {
        console.log(`El libro "${this.titulo}" ya estaba disponible.`);
      }
    }
  }
  
  const catalogo = [
    new Libro("Cien Años de Soledad", "Gabriel García Márquez", "Disponible"),
    new Libro("1984", "George Orwell", "Prestado"),
    new Libro("El Señor de los Anillos", "J.R.R. Tolkien", "Disponible"),
    new Libro("Fahrenheit 451", "Ray Bradbury", "Disponible"),
    new Libro("Crónica de una Muerte Anunciada", "Gabriel García Márquez", "Prestado"),
    new Libro("La Metamorfosis", "Franz Kafka", "Disponible"),
    new Libro("Ensayo sobre la Ceguera", "José Saramago", "Prestado"),
    new Libro("Rayuela", "Julio Cortázar", "Disponible"),
    new Libro("El Principito", "Antoine de Saint-Exupéry", "Prestado"),
    new Libro("Rebelión en la Granja", "George Orwell", "Disponible"),
  ];
  
  function normalizarTexto(texto) {
    if (!texto) return null;
  
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function mostrarCatalogo() {
    console.log("--- Catálogo de la Biblioteca ---");
    for (const libro of catalogo) {
      libro.mostrarInfo();
    }
  }
  
  function buscarLibroPorTitulo(titulo) {
    const tituloNormalizado = normalizarTexto(titulo);
    if (!tituloNormalizado) return null;
  
    return catalogo.find(
      libro => normalizarTexto(libro.titulo) === tituloNormalizado
    );
  }
  
  function buscarLibroPorAutor(autor) {
    const autorNormalizado = normalizarTexto(autor);
    if (!autorNormalizado) return [];
  
    return catalogo.filter(
      libro => normalizarTexto(libro.autor) === autorNormalizado
    );
  }
  
  alert("📚 ¡Bienvenido al Gestor de Inventario de Biblioteca! 📚");
  alert("Abre la consola del navegador para ver los resultados");
  
  let continuar = true;
  
  while (continuar) {
    const opcion = prompt(
      "Selecciona una opción:\n" +
        "1 - Ver catálogo completo\n" +
        "2 - Consultar un libro por título\n" +
        "3 - Consultar libros por autor\n" +
        "4 - SALIR"
    );
  
    switch (opcion) {
      case "1":
        mostrarCatalogo();
        break;
  
      case "2":
        const tituloBuscado = prompt("Ingresa el título del libro:");
        const libro = buscarLibroPorTitulo(tituloBuscado);
  
        if (!tituloBuscado) {
          console.log("Búsqueda cancelada.");
          break;
        }
  
        if (libro) {
          libro.mostrarInfo();
  
          if (libro.estado === "Disponible") {
            if (confirm("¿Deseas prestar este libro?")) {
              libro.prestar();
            }
          } else {
            if (confirm("¿Deseas devolver este libro?")) {
              libro.devolver();
            }
          }
        } else {
          console.log("Libro no encontrado en el catálogo.");
        }
        break;
  
      case "3":
        const autorBuscado = prompt("Ingresa el autor del libro:");
  
        if (!autorBuscado) {
          console.log("Búsqueda cancelada.");
          break;
        }
  
        const librosPorAutor = buscarLibroPorAutor(autorBuscado);
  
        if (librosPorAutor.length > 0) {
          console.log(`Libros de ${autorBuscado}:`);
          for (const libro of librosPorAutor) {
            libro.mostrarInfo();
          }
        } else {
          console.log("No se encontraron libros de ese autor en el catálogo.");
        }
        break;
  
      case "4":
        continuar = false;
        alert("📚 ¡Gracias por usar el sistema! 📚");
        break;
  
      default:
        alert("Opción no válida. Intenta nuevamente.");
    }
  }
  