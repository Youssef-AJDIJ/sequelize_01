'use strict';

const express = require('express');
const {isAuthenticated} = require('./middlewares/isAuthenticated.js');
const cors = require('cors');
const morgan = require('morgan');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);

require('dotenv').config(); // Carga las variables de entorno

// Módulos locales (asegúrate de que las rutas coincidan con tus archivos .cjs)
const Connection = require('./config/db.js'); 
const db = require('./models/index.js');
const routerBook = require('./router/book.router.js');
const routerUser = require('./router/user.router.js');
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())
                    // app.use(cors({
                    //     origin: "http://localhost:5000", // La URL exacta de tu frontend
                    //     credentials: true                // Permite el intercambio de cookies
                    // }));
app.use(morgan("dev"));
const Port = process.env.PORT || 3000;

const options = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'book_store'
};
const sessionStore = new MySQLStore(options);
app.use(session({
    key: 'session_cookie_name',
    secret: process.env.JWT_SECRET || 'your_secret_key_here',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24, // 1 día
        httpOnly: true,
        secure: false // Cambia a true si usas HTTPS
    }
}));

 //Rutas
 app.get('/',(req, res) => {
     res.json({ user: req.session.username });
 });

app.use("/api", routerBook);
app.use("/api/auth", routerUser);

// Test conexión con MySQL y servidor
// Asegúrate de que la clase Connection en db.js use module.exports
const server = new Connection(db, Port, app);

server.connect();
server.server();