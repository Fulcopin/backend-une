const express = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes'); 
const funcionesSustantivasRoutes = require('./funcionesSustantivas.routes'); 
const programasAnaliticosRoutes = require('./programasAnaliticos.routes');
const datosAcademicosRoutes = require('./datosAcademicos.routes');
const profesorRoutes = require('./profesor.routes');
const syllabusRoutes = require('./syllabus.routes');
const router = express.Router();

module.exports = (app) => {
  app.use('/api', router);
  router.use('/auth', authRoutes);
  router.use('/users', userRoutes);
  router.use('/funciones-sustantivas', funcionesSustantivasRoutes); 
  router.use('/programas-analiticos', programasAnaliticosRoutes); 
  router.use('/datos-academicos', datosAcademicosRoutes);
  router.use('/profesores', profesorRoutes);
  router.use('/api/syllabi', syllabusRoutes);
};