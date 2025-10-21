const libros=[
  {
    titulo:"cien años de soledad",
    autor:"gabriel garcía márquez",
    añoPublicacion:1967,
    isbn:"9780060883287"
  },
  {
    titulo:"el principito",
    autor:"antoine de saint",
    añoPublicacion:1943,
    isbn:"9780156012195"
  },
  {
    titulo:"rayuela",
    autor:"julio cortazar",
    añoPublicacion:1963,
    isbn:"9788437604947"
  }
]
function buscarPorTituloOAutor(texto){
  for(let i=0;i<libros.length;i++){
    if(libros[i].titulo.includes(texto)||libros[i].autor.includes(texto)){
      return libros[i]
    }
  }
  return"no se encontro ningun libro con ese titulo o autor"
}
function listarLibros(){
  return libros
}
console.table(listarLibros())
console.table(buscarPorTituloOAutor("principito"))
console.table(buscarPorTituloOAutor("borges"))
