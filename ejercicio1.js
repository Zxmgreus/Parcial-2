const estudiantes = [
  {
    cedula: "1283921453",
    apellidos: "Florez Herrera",
    nombres: "Yireth Zareth",
    programaAcademico: "Bacteriologia",
    materias: ["Bacteriologia", "bioestadistica", "hematologia"],
    promedioNota: 4.9
  },
  {
    cedula: "1142917355",
    apellidos: "Mendoza Jimenez",
    nombres: "Samir de Jesus",
    programaAcademico: "Ing sistemas",
    materias: ["electiva", "programacion", "ingles"],
    promedioNota: 4.95
  },
  {
    cedula: "0998765432",
    apellidos: "machado aury",
    nombres: "sandra valentina",
    programaAcademico: "psicología",
    materias: ["psicologia", "sociales", "humanidades"],
    promedioNota: 4.2
  }
]
function buscarPorCedula(cedulaBuscada) {
  for (let i=0;i<estudiantes.length;i++) {
    if (estudiantes[i].cedula===cedulaBuscada) {
      return estudiantes[i]
    }
  }
  return "no se encontro ningun estudiante con esa cedula"
}
console.table(buscarPorCedula("1142917355"))
console.table(buscarPorCedula("0000000000"))
