import express from "express";

const app = express();
const port = 3000;

// Para interpretar body como JSON
app.use(express.json());

const calculos = [];

app.get("/", (req, res) => {
  // Responder con string
  res.send("Hola mundo!");
});

app.post("/datos",(req ,res)=>{
    const base = Number(req.body.base);
    const altura = Number(req.body.altura);

    if(base == 0 || altura == 0 || base == ""|| altura == "" || base < 0 || altura < 0 ){
      return res.status(400).json({ success: false, message: "base y altura deben ser números > 0 y los campos no pueden estar vacios." });
    }
    const perimetro = 2*(base + altura);
    const superficie = base * altura;

    const item = {base,altura,perimetro,superficie};
    calculos.push(item);

    res.status(201).json({...item,tipo : base === altura ? "cuadrado":"rectangulo"});
})

app.get("/datos", (req, res) => {
  res.json(
    calculos.map(c => ({...c, tipo: c.base === c.altura ? "cuadrado" : "rectangulo"}))
  );
});

app.listen(port, () => {
  console.log(`La aplicación esta funcionando en ${port}`);
});