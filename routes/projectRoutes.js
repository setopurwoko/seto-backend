'use strict';

const express = require('express');
const router = express.Router();

// Hubungkan rute ini dengan file controller yang baru kita bikin di atas
const projectController = require('../controllers/projectController');

// Mapping URL ke fungsi controllernya masing-masing
router.get('/', projectController.getAllProjects);          // GET /api/projects
router.get('/:id', projectController.getProjectById);       // GET /api/projects/:id
router.post('/', projectController.createProject);          // POST /api/projects
router.put('/:id', projectController.updateProject);        // PUT /api/projects/:id
router.delete('/:id', projectController.deleteProject);     // DELETE /api/projects/:id

module.exports = router;