'use strict';

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config(); // Carga las variables de entorno

// Módulos locales (asegúrate de que las rutas coincidan con tus archivos .cjs)
const Connection = require('./config/db.js'); 
const db = require('./models/index.js');
const routerBook = require('./router/book.router.js');

const Port = process.env.PORT || 3000;
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Rutas
app.get("/", (req, res) => {
    res.send("home page");
});

app.use("/api", routerBook);

// Test conexión con MySQL y servidor
// Asegúrate de que la clase Connection en db.js use module.exports
const server = new Connection(db, Port, app);

server.connect();
server.server();