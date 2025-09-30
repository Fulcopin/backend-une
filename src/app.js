const express = require('express');
const bodyParser = require('body-parser'); // bodyParser está bien, es parte de Express
const cors = require('cors');
const routes = require('./routes'); // Tu enrutador principal

// --- PASO 1: IMPORTA LO NECESARIO PARA LA RUTA ESPECIAL DE UPLOAD ---
const multer = require('multer');
const upload = multer({ dest: 'uploads/' }); // Asegúrate de que esta carpeta exista en la raíz de tu backend
const profesorController = require('./controllers/profesor.controller'); // Ajusta la ruta si es necesario
const { authenticate, authorize } = require('./middlewares/auth.middleware'); // Ajusta la ruta

const app = express();

// --- Middlewares de configuración inicial (CORS, etc.) ---
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// =======================================================================
// --- BLOQUE DE SOLUCIÓN ---
// =======================================================================

// --- PASO 2: DEFINE LA RUTA ESPECIAL DE UPLOAD ANTES DEL BODY-PARSER ---
// Esta es la "entrada de entregas" para archivos. Se maneja antes que el resto.
app.post(
  '/api/profesores/upload', // La URL completa
  authenticate,
  authorize(['administrador']),
  upload.single('file'),
  profesorController.bulkCreate
);

// --- PASO 3: AHORA APLICA EL ANALIZADOR DE JSON PARA TODAS LAS DEMÁS RUTAS ---
// Este middleware solo se aplicará a las rutas que no coincidieron con la de upload.
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// =======================================================================

// --- PASO 4: REGISTRA TODAS TUS OTRAS RUTAS NORMALES ---
// Estas rutas sí esperan recibir y procesar JSON.
routes(app);

// --- Manejo de errores (tu código original está bien) ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something broke!' });
});

module.exports = app;