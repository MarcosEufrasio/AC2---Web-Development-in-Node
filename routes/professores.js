const express = require('express');
const router = express.Router();
const professoresController = require('../controllers/professoresController');


router.get('/', professoresController.getAllUsers);

router.get('/:id', professoresController.getUserById);

router.get('/:id/turmas', professoresController.getTurmasById);

router.post('/', professoresController.createUser);

router.put('/:id', professoresController.updateProfessor);

router.post('/:id/turmas', professoresController.addTurma);

router.get('/departamento/:departamento', professoresController.getProfessoresByDepartamento);

router.delete('/:id', professoresController.deleteProfessor);

module.exports = router;