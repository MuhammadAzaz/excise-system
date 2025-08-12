// src/routes/personRoutes.js
const express = require('express');
const router = express.Router();
const PersonCtrl = require('../controllers/personController');

// list all persons
router.get('/', PersonCtrl.list);

// get one person
router.get('/:id', PersonCtrl.getById);

// create new person
router.post('/', PersonCtrl.create);

// update existing person
router.put('/:id', PersonCtrl.update);

// delete person
router.delete('/:id', PersonCtrl.remove);

module.exports = router;