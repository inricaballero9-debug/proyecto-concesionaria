const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔐 LOGIN
app.post("/login", (req, res) => {
  const { user, pass } = req.body;

  if (user === "admin" && pass === "123") {
    return res.json({ ok: true });
  }

  return res.json({ ok: false });
});

// 🚗 BASE DE DATOS EN MEMORIA
let autos = [];
let ventas = [];

// 📥 AUTOS
app.get("/autos", (req, res) => {
  res.json(autos);
});

// ➕ CREAR AUTO
app.post("/autos", (req, res) => {
  const { marca, modelo, anio, color, precio } = req.body;

  const nuevo = {
    id: Date.now(),
    marca,
    modelo,
    anio,
    color,
    precio,
    estado: "disponible",
  };

  autos.push(nuevo);

  res.json(nuevo);
});

// ✏️ EDITAR AUTO
app.put("/autos/:id", (req, res) => {
  const id = Number(req.params.id);

  autos = autos.map((a) => {
    if (a.id === id) {
      return {
        ...a,
        marca: req.body.marca,
        modelo: req.body.modelo,
        anio: req.body.anio,
        color: req.body.color,
        precio: req.body.precio,
        estado: req.body.estado || a.estado,
      };
    }
    return a;
  });

  res.json({ ok: true });
});

// ❌ ELIMINAR AUTO
app.delete("/autos/:id", (req, res) => {
  const id = Number(req.params.id);
  autos = autos.filter((a) => a.id !== id);
  res.json({ ok: true });
});

// 💰 VENTAS
app.post("/ventas", (req, res) => {
  const { idCarro, cliente } = req.body;

  const auto = autos.find((a) => a.id === Number(idCarro));

  if (!auto) {
    return res.json({ error: "Auto no encontrado" });
  }

  if (auto.estado === "vendido") {
    return res.json({ error: "Este auto ya fue vendido" });
  }

  // cambiar estado
  auto.estado = "vendido";

  const venta = {
    id: Date.now(),
    idCarro: auto.id,
    marca: auto.marca,
    modelo: auto.modelo,
    cliente,
    fecha: new Date().toLocaleString(),
  };

  ventas.push(venta);

  res.json({ ok: true, venta });
});

// 📋 VER VENTAS
app.get("/ventas", (req, res) => {
  res.json(ventas);
});

// 🚀 SERVER
app.listen(3001, () => {
  console.log("Backend corriendo en http://localhost:3001");
});

app.get("/stats", (req, res) => {
  const totalAutos = autos.length;
  const totalVentas = ventas.length;

  res.json({
    totalAutos,
    totalVentas,
  });
});
