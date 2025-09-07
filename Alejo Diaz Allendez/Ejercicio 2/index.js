import express from "express"

const app = express();
const port = 3000;

app.use(express.json());

const alumnos = [{ 
    nombre: "Alejo",
    notas: [8, 7, 7]
}]

app.get("/", (req, res) => {
  // Responder con string
  res.send("Hola mundo!");
});

app.post("/lista",(req ,res)=>{
   const {nombre,notas}= req.body;
    
   if (!nombre || typeof nombre !== "string") {
        return res.status(400).json({ message: "nombre es requerido" });
    }
    if(!Array.isArray(notas) || notas.length !==3){
        return res.status(400).json({ message: "deben existir 3 notas" });
    }
    if(!notas.every(n=>Number.isFinite(n) && n>0 && n <=10)){
        return res.status(400).json({ message: "todas las notas deber ser numeros mayores a 0" });
    }
    if(alumnos.some (a=> a.nombre.trim().toLocaleLowerCase()=== nombre.trim().toLocaleLowerCase())){
        return res.status(409).json({ message: "El alumno ya existe" });
    }
    
   
    const item = {nombre,notas};
    alumnos.push(item);
    return res.status(201).json({ success : true, message : "Alumno creado"});
})

app.put("/lista",(req,res)=>{
    const {nombre,nuevoNombre,notas} = req.body;

    if (!nombre || typeof nombre !== "string") {
        return res.status(400).json({ message: "nombre es requerido para modificar" });
    }
    const busqueda = alumnos.findIndex(
        a => a.nombre.trim().toLocaleLowerCase() === nombre.trim().toLocaleLowerCase()
    );
    if(busqueda === -1){
        return res.status(404).json({message : "Alumno no encontrado"});
    }

    if(nuevoNombre !== undefined){
        if(!nuevoNombre || typeof nuevoNombre !== "string"){
            return res.status(400).json({message : "Nuevo nombre invalido"});
        }
        const alumnoExiste = alumnos.some(
            (a , i) => i !== busqueda && a.nombre.trim().toLocaleLowerCase() === nuevoNombre.trim().toLocaleLowerCase() 
        );
        if(alumnoExiste){
            return res.status(409).json({message : "Ya existe un Alumno con ese nombre"});
        }
        alumnos[busqueda].nombre = nuevoNombre;
    }
    if(notas !== undefined){
        if(!Array.isArray(notas) || notas.length !== 3){
            return res.status(400).json({ message: "deben existir exactamente 3 notas" });
        }
        if (!notas.every(n => Number.isFinite(n) && n > 0 && n <= 10)) {
            return res.status(400).json({ message: "todas las notas deben ser números > 0 y ≤ 10" });
        }
        alumnos[busqueda].notas = notas.map(Number);
    }
    if (notas === undefined && notas === undefined) {
    return res.status(400).json({ message: "Nada para modificar" });
  }

  return res.json({ success: true, message: "Alumno modificado", alumno: alumnos[busqueda] });
});


app.get("/lista", (req, res) => {
  res.json(alumnos.map(a =>{
     const promedio = ((a.notas[0]+a.notas[1]+a.notas[2])/3).toFixed(2);
     const estadoAlumno =  promedio < 6 ? `${a.nombre} está reprobado`
    : promedio >= 6 && promedio < 8 ? `${a.nombre} está aprobado`
    : `${a.nombre} está promocionado`;
    return { ...a, promedio, estadoAlumno };
    ;}
  ));
});

app.listen(port, () => {
  console.log(`La aplicación esta funcionando en ${port}`);
});
