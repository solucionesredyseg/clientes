const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/clientes.db", (err) => {
    if (err) {
        console.log("❌ Error al conectar a la base de datos:", err);
    } else {
        console.log("✅ Base de datos conectada correctamente");
    }
});

// Crear tabla si no existe
db.run(`
    CREATE TABLE IF NOT EXISTS clientes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT,
        telefono TEXT,
        correo TEXT,
        empresa TEXT
    )
`);

module.exports = db;
