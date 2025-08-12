// src/controllers/personController.js
const { Person } = require('../models');

module.exports = {
  // GET /api/persons
  async list(req, res) {
    try {
      const people = await Person.findAll();
      return res.json(people);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch persons' });
    }
  },

  // GET /api/persons/:id
  async getById(req, res) {
    const { id } = req.params;
    try {
      const person = await Person.findByPk(id);
      if (!person) return res.status(404).json({ error: 'Person not found' });
      return res.json(person);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch person' });
    }
  },

  // POST /api/persons
  async create(req, res) {
    const { cnic, mobile, firstname, lastname, city, fulladdress, postoffice, persontype } = req.body;
    try {
      const newPerson = await Person.create({
        cnic, mobile, firstname, lastname, city, fulladdress, postoffice, persontype
      });
      return res.status(201).json(newPerson);
    } catch (err) {
      console.error(err);
      // Handle unique constraint errors
      if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({ error: err.errors.map(e => e.message) });
      }
      return res.status(500).json({ error: 'Failed to create person' });
    }
  },

  // PUT /api/persons/:id
  async update(req, res) {
    const { id } = req.params;
    const updates = req.body;
    // Remove any unexpected fields not in the Person model
    const { qualification, ...fieldsToUpdate } = updates;
    try {
      // Perform update; MySQL does not support returning:true
      const count = await Person.update(fieldsToUpdate, {
        where: { personid: id }
      });
      if (count === 0) {
        return res.status(404).json({ error: 'Person not found' });
      }
      // Fetch the updated record
      const updated = await Person.findByPk(id);
      return res.json(updated);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to update person' });
    }
  },

  // DELETE /api/persons/:id
  async remove(req, res) {
    const { id } = req.params;
    try {
      const deleted = await Person.destroy({ where: { personid: id } });
      if (!deleted) return res.status(404).json({ error: 'Person not found' });
      return res.status(204).send();
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete person' });
    }
  }
};