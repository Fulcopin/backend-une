const db = require('../models'); // Importa desde el index de modelos
const Syllabus = db.Syllabus;   // Accede al modelo Syllabus
const Usuario = db.Usuario;     // Necesario para incluir datos del creador

// --- CREAR UN NUEVO SYLLABUS ---
exports.create = async (req, res) => {
  try {
    const { nombre, periodo, materias, datos_syllabus } = req.body;
    const usuario_id = req.user.id; 

    if (!nombre || !periodo || !materias || !datos_syllabus) {
      return res.status(400).json({
        success: false,
        message: 'Los campos nombre, periodo, materias y datos_syllabus son obligatorios'
      });
    }
    
    const nuevoSyllabus = await Syllabus.create({
      nombre,
      periodo,
      materias,
      datos_syllabus,
      usuario_id
    });
    
    return res.status(201).json({
      success: true,
      message: 'Syllabus creado exitosamente',
      data: nuevoSyllabus
    });
  } catch (error) {
    console.error('Error al crear syllabus:', error);
    return res.status(500).json({
      success: false,
      message: 'Error interno al crear el syllabus',
      error: error.message
    });
  }
};

// --- OBTENER TODOS LOS SYLLABI (SOLO ADMIN) ---
exports.getAll = async (req, res) => {
  try {
    const syllabi = await Syllabus.findAll({
      order: [['updated_at', 'DESC']],
      include: {
        model: Usuario,
        as: 'creador',
        attributes: ['id', 'nombres', 'apellidos']
      }
    });
    return res.status(200).json({ success: true, data: syllabi });
  } catch (error) {
    console.error('Error al obtener syllabi:', error);
    return res.status(500).json({
      success: false,
      message: 'Error interno al obtener los syllabi',
      error: error.message
    });
  }
};

// --- OBTENER UN SYLLABUS POR ID ---
exports.getById = async (req, res) => {
  try {
    const { id } = req.params;
    const syllabus = await Syllabus.findByPk(id, {
      include: {
        model: Usuario,
        as: 'creador',
        attributes: ['id', 'nombres', 'apellidos']
      }
    });
    
    if (!syllabus) {
      return res.status(404).json({ success: false, message: `Syllabus con ID ${id} no encontrado` });
    }
    
    return res.status(200).json({ success: true, data: syllabus });
  } catch (error) {
    console.error('Error al obtener syllabus:', error);
    return res.status(500).json({
      success: false,
      message: 'Error interno al obtener el syllabus',
      error: error.message
    });
  }
};

// --- ¡NUEVA FUNCIÓN AÑADIDA! ---
// --- OBTENER LOS SYLLABI DEL USUARIO AUTENTICADO PARA EL ÚLTIMO PERIODO ---
exports.getMine = async (req, res) => {
  try {
    const usuario_id = req.user.id; // ID del profesor que hace la petición

    // 1. Encontrar cuál es el "último periodo" basándonos en el orden alfabético descendente.
    const ultimoPeriodoEntry = await Syllabus.findOne({
      attributes: ['periodo'],
      order: [['periodo', 'DESC']],
      limit: 1 // Aseguramos que solo traiga uno
    });

    // Si no hay ningún syllabus en toda la base de datos, no hay nada que mostrar.
    if (!ultimoPeriodoEntry) {
      return res.status(200).json({ 
          success: true, 
          data: {
              periodo: "N/A", // Indicamos que no se encontró un periodo
              syllabi: []
          } 
      });
    }

    const ultimoPeriodo = ultimoPeriodoEntry.periodo;

    // 2. Buscar todos los syllabi que pertenezcan a ESE profesor y a ESE último periodo.
    const syllabi = await Syllabus.findAll({
      where: {
        usuario_id: usuario_id,
        periodo: ultimoPeriodo
      },
      order: [['updated_at', 'DESC']],
      // No es estrictamente necesario incluir el creador, pero es buena práctica
      include: { 
        model: Usuario,
        as: 'creador',
        attributes: ['id', 'nombres', 'apellidos']
      }
    });

    return res.status(200).json({ 
      success: true, 
      data: {
        periodo: ultimoPeriodo,
        syllabi: syllabi
      }
    });

  } catch (error) {
    console.error('Error al obtener los syllabi del profesor:', error);
    return res.status(500).json({
      success: false,
      message: 'Error interno al obtener los syllabi del profesor',
      error: error.message
    });
  }
};

// --- ACTUALIZAR UN SYLLABUS ---
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const userRol = req.user.rol;
    
    const syllabus = await Syllabus.findByPk(id);
    
    if (!syllabus) {
      return res.status(404).json({ success: false, message: `Syllabus con ID ${id} no encontrado` });
    }

    // ¡VERIFICACIÓN DE PERMISOS! Solo el creador o un admin puede editar.
    if (syllabus.usuario_id !== userId && userRol !== 'administrador') {
        return res.status(403).json({ success: false, message: 'No tienes permiso para editar este syllabus.' });
    }
    
    await syllabus.update(req.body);
    
    return res.status(200).json({
      success: true,
      message: 'Syllabus actualizado exitosamente',
      data: syllabus
    });
  } catch (error) {
    console.error('Error al actualizar syllabus:', error);
    return res.status(500).json({
      success: false,
      message: 'Error interno al actualizar el syllabus',
      error: error.message
    });
  }
};

// --- ELIMINAR UN SYLLABUS (Borrado Lógico) ---
exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const userRol = req.user.rol;

    const syllabus = await Syllabus.findByPk(id);
    
    if (!syllabus) {
      return res.status(404).json({ success: false, message: `Syllabus con ID ${id} no encontrado` });
    }

    // ¡VERIFICACIÓN DE PERMISOS!
    if (syllabus.usuario_id !== userId && userRol !== 'administrador') {
        return res.status(403).json({ success: false, message: 'No tienes permiso para eliminar este syllabus.' });
    }
    
    await syllabus.destroy();
    
    return res.status(200).json({ success: true, message: 'Syllabus eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar syllabus:', error);
    return res.status(500).json({
      success: false,
      message: 'Error interno al eliminar el syllabus',
      error: error.message
    });
  }
};