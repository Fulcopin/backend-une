const { sequelize } = require('../config/db');
const Sequelize = require('sequelize');
const User = require('./User');
const Sustantivo = require('./Sustantivo');
const initUsuario = require('./usuarios');
const initFuncionesSustantivas = require('./funciones_sustantivas');
const initProgramasAnaliticos = require('./programas_analiticos');
const initFacultad = require('./facultades');
const initCarrera = require('./carreras');
const initProfesor = require('./profesores');
const initSyllabus = require('./syllabi');
// Inicializa el modelo Usuario
const Usuario = initUsuario(sequelize, Sequelize.DataTypes);
const FuncionesSustantivas = initFuncionesSustantivas(sequelize, Sequelize.DataTypes); 
const ProgramasAnaliticos = initProgramasAnaliticos(sequelize, Sequelize.DataTypes); 
const Facultad = initFacultad(sequelize, Sequelize.DataTypes);
const Carrera = initCarrera(sequelize, Sequelize.DataTypes);
const Profesor = initProfesor(sequelize, Sequelize.DataTypes)
const Syllabus = initSyllabus(sequelize, Sequelize.DataTypes);
// Definir relaciones
User.hasMany(Sustantivo, {
  foreignKey: 'usuario_id',
  as: 'sustantivos'
});

Sustantivo.belongsTo(User, {
  foreignKey: 'usuario_id',
  as: 'usuario'
});
ProgramasAnaliticos.belongsTo(Usuario, {
  foreignKey: 'usuario_id',
  as: 'creador'
});
Facultad.hasMany(Carrera, {
  foreignKey: 'facultad_id', // La columna en la tabla 'carreras'
  as: 'carreras'            // El alias que usas en el `include`
});
Carrera.belongsTo(Facultad, {
  foreignKey: 'facultad_id',
  as: 'facultad'            // El alias que usas en el `include`
});

// Relación: Carrera <--> Profesor (Una Carrera tiene muchos Profesores)
Carrera.hasMany(Profesor, {
  foreignKey: 'carrera_id',
  as: 'profesores'
});
Profesor.belongsTo(Carrera, {
  foreignKey: 'carrera_id',
  as: 'carrera'             // El alias que usas en el `include`
});
Syllabus.belongsTo(Usuario, {
  foreignKey: 'usuario_id',
  as: 'creador'
});

module.exports = {
  sequelize,
  User,
  Sustantivo,
  Usuario ,
  FuncionesSustantivas,
  ProgramasAnaliticos,
  Facultad,
  Carrera,
  Profesor,
  Syllabus
  
};