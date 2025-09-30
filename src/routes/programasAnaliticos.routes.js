const express = require('express');
const router = express.Router();
const programasController = require('../controllers/programasController');
const { authenticate, authorize } = require('../middlewares/auth.middleware');

// Proteger todas las rutas de este archivo con autenticación
router.use(authenticate);

// Rutas CRUD para Programas Analíticos
// Solo los administradores pueden gestionar programas
router.get('/', authorize(['administrador']), programasController.getAll);
router.get('/:id', authorize(['administrador']), programasController.getById);
router.post('/', authorize(['administrador']), programasController.create);
router.put('/:id', authorize(['administrador']), programasController.update);
router.delete('/:id', authorize(['administrador']), programasController.delete);

module.exports = router;