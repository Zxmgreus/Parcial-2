const estudiantes=[
  {
    cedula:"1142917355",
    apellidos:"mendoza jimenez",
    nombres:"Samir de jesus",
    programaAcademico:"ingenieria de sistemas",
    materias:["fisica","programacion","ingles"],
    promedioNota:4.75
  },
  {
    cedula:"104283182",
    apellidos:"florez herrera",
    nombres:"yireth zareth",
    programaAcademico:"bacteriologia",
    materias:["bioestadistica","hematologia","frances"],
    promedioNota:3.90
  },
  {
    cedula:"103948329",
    apellidos:"almeda zambrano",
    nombres:"juan alejandro",
    programaAcademico:"ingenieria mecatronica",
    materias:["fisica avanzada","leyes gravitacionales","cuantica"],
    promedioNota:3.48
  },
  {
    cedula:"989765432",
    apellidos:"veralis castillo",
    nombres:"sofia sar",
    programaAcademico:"psicologia",
    materias:["psicologia","sociales","humanidades"],
    promedioNota:4.5
  }
];
function agregarEstudiante(nuevoEstudiante){
  estudiantes.push(nuevoEstudiante);
  console.log("estudiante agregado");
}
function listarEstudiantesOrdenados(){
  const ordenados=[...estudiantes].sort((a,b)=>
    a.apellidos.localeCompare(b.apellidos)
  );
  console.log("listado de estudiantes:");
  ordenados.forEach((e)=>{
    console.log(`${e.cedula} - ${e.nombres} ${e.apellidos} (${e.programaAcademico})`);
  });
}
function buscarEstudiantePorCedula(cedula){
  const estudiante=estudiantes.find((e)=>e.cedula===cedula);
  if(estudiante){
    console.log("estudiante encontrado:");
    console.log(estudiante);
  }else{
    console.log("estudiante no encontrado");
  }
}
function actualizarEstudiante(cedula,nuevosDatos){
  const index=estudiantes.findIndex((e)=>e.cedula===cedula);
  if(index!==-1){
    estudiantes[index]={...estudiantes[index],...nuevosDatos};
    console.log("estudiante actualizado");
  }else{
    console.log("estudiante no encontrado");
  }
}
function eliminarEstudiante(cedula){
  const index=estudiantes.findIndex((e)=>e.cedula===cedula);
  if(index!==-1){
    estudiantes.splice(index,1);
    console.log("estudiante eliminado");
  }else{
    console.log("estudiante no encontrado");
  }
}
agregarEstudiante({
  cedula:"900000001",
  apellidos:"lopez rivera",
  nombres:"juan pablo",
  programaAcademico:"arquitectura",
  materias:["diseno","historia","matematicas"],
  promedioNota:3.3
});
listarEstudiantesOrdenados();
console.log(buscarEstudiantePorCedula("104283182"));
actualizarEstudiante("1142917355",{nombres:"Samir",promedioNota:4.9});
eliminarEstudiante("989765432");
listarEstudiantesOrdenados();