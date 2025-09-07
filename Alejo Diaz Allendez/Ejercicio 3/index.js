import express from "express"

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  // Responder con string
  res.send("Hola mundo!");
});

const tareas = [
    {nombre : "Hacer el tp de Programacion IV", completada : false},
    {nombre: "Terminar el tp de Metodologias de Sistemas II", completada : true}
]

app.post("/tareas", (req, res)=>{
    const {nombre,completada} = req.body;

    if(!nombre || typeof nombre !=="string" || nombre.trim() === ""){
        return res.status(400).json({message : "Ingrese el nombre de la tarea"});
    }
    if(completada !== undefined && typeof completada !== "boolean"){
        return res.status(400).json({message : "Completada debe ser (true/false)"});
    }

    const nombreLimpio = nombre.trim().toLocaleLowerCase();
    const existe = tareas.some(t => t.nombre.trim().toLocaleLowerCase() === nombreLimpio);
    if(existe){
        return res.status(409).json({message : "La tarea ya existe"});
    }

    const tarea = {nombre : nombre.trim(), completada : completada ?? false};
    tareas.push(tarea);

    return res.status(201).json({ message: "Tarea creada", tarea});
})


app.get("/tareas",(req,res)=>{
    const {completada} = req.query;

    if(completada === undefined){
        return res.json(tareas);
    }
    if(completada!=="true" && completada !=="false"){
        return res.status(400).json({message : "Tarea completada deber ser True o False"});
    }

    const bandera = completada === "true";
    const filtro = tareas.filter(t => t.completada === bandera);
    return res.json(filtro);

})

app.put("/tareas",(req,res)=>{
    const {nombre,completada} = req.body;

    if(!nombre || typeof nombre !== "string" || nombre.trim() === ""){
        return res.status(400).json({message : "Ingrese el nombre de la tarea a modificar"});
    }

    const filtro = tareas.findIndex(
        t => t.nombre.trim().toLocaleLowerCase() === nombre.trim().toLocaleLowerCase()
    );
    if(filtro === -1){
        return res.status(404).json({message : "Tarea no encontrada"});
    }

    if(completada === undefined){
        return res.status(400).json({message : "Agregar si es esta completada o no (true/false)"});
    }
    if(typeof completada!== "boolean"){
        return res.status(400).json({message : "completada deber ser un booleano (true/false("});
    }

    tareas[filtro].completada = completada;

    return res.json({message : "Tarea Actualizada", tarea : tareas [filtro]});
})



app.listen(port, () => {
  console.log(`La aplicación esta funcionando en ${port}`);
});
