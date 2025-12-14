const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Obtener todos los clientes
app.get("/clientes", (req, res) => {
    db.all("SELECT * FROM clientes", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Agregar cliente nuevo
app.post("/clientes", (req, res) => {
    const { nombre, telefono, correo, empresa } = req.body;

    db.run(
        "INSERT INTO clientes (nombre, telefono, correo, empresa) VALUES (?, ?, ?, ?)",
        [nombre, telefono, correo, empresa],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        }
    );
});

// Editar cliente
app.put("/clientes/:id", (req, res) => {
    const { nombre, telefono, correo, empresa } = req.body;
    const id = req.params.id;

    db.run(
        "UPDATE clientes SET nombre=?, telefono=?, correo=?, empresa=? WHERE id=?",
        [nombre, telefono, correo, empresa, id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ mensaje: "Cliente actualizado" });
        }
    );
});

// Eliminar cliente
app.delete("/clientes/:id", (req, res) => {
    const id = req.params.id;

    db.run("DELETE FROM clientes WHERE id=?", id, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ mensaje: "Cliente eliminado" });
    });
});

// Iniciar servidor
    app.get("/prueba", (req, res) => {
    res.send("FUNCIONA");
});


app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});
