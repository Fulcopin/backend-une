var DataTypes = require("sequelize").DataTypes;
var _actividades = require("./actividades");
var _carreras = require("./carreras");
var _facultades = require("./facultades");
var _funciones_sustantivas = require("./funciones_sustantivas");
var _playing_with_neon = require("./playing_with_neon");
var _profesores = require("./profesores");
var _programas_analiticos = require("./programas_analiticos");
var _sustantivos = require("./sustantivos");
var _syllabi = require("./syllabi");
var _users = require("./users");
var _usuarios = require("./usuarios");

function initModels(sequelize) {
  var actividades = _actividades(sequelize, DataTypes);
  var carreras = _carreras(sequelize, DataTypes);
  var facultades = _facultades(sequelize, DataTypes);
  var funciones_sustantivas = _funciones_sustantivas(sequelize, DataTypes);
  var playing_with_neon = _playing_with_neon(sequelize, DataTypes);
  var profesores = _profesores(sequelize, DataTypes);
  var programas_analiticos = _programas_analiticos(sequelize, DataTypes);
  var sustantivos = _sustantivos(sequelize, DataTypes);
  var syllabi = _syllabi(sequelize, DataTypes);
  var users = _users(sequelize, DataTypes);
  var usuarios = _usuarios(sequelize, DataTypes);

  profesores.belongsTo(carreras, { as: "carrera", foreignKey: "carrera_id"});
  carreras.hasMany(profesores, { as: "profesores", foreignKey: "carrera_id"});
  carreras.belongsTo(facultades, { as: "facultad", foreignKey: "facultad_id"});
  facultades.hasMany(carreras, { as: "carreras", foreignKey: "facultad_id"});
  sustantivos.belongsTo(users, { as: "usuario", foreignKey: "usuario_id"});
  users.hasMany(sustantivos, { as: "sustantivos", foreignKey: "usuario_id"});
  programas_analiticos.belongsTo(usuarios, { as: "usuario", foreignKey: "usuario_id"});
  usuarios.hasMany(programas_analiticos, { as: "programas_analiticos", foreignKey: "usuario_id"});
  syllabi.belongsTo(usuarios, { as: "usuario", foreignKey: "usuario_id"});
  usuarios.hasMany(syllabi, { as: "syllabis", foreignKey: "usuario_id"});

  return {
    actividades,
    carreras,
    facultades,
    funciones_sustantivas,
    playing_with_neon,
    profesores,
    programas_analiticos,
    sustantivos,
    syllabi,
    users,
    usuarios,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
