const express = require('express');

const router = express.Router();

const Department =
  require('../models/Department');


// GET

router.get('/', async (req, res) => {

  try {

    const departments =
      await Department.find()
        .sort({ name: 1 });

    res.json(departments);

  } catch (error) {

    console.error(
      'GET departments error:',
      error
    );

    res.status(500).json({
      message:
        'Failed to fetch departments'
    });

  }

});


// ADD

router.post('/', async (req, res) => {

  try {

    const {
      name,
      description
    } = req.body;


    if (!name) {

      return res.status(400).json({
        message:
          'Department name is required'
      });

    }


    const existing =
      await Department.findOne({
        name
      });


    if (existing) {

      return res.status(409).json({
        message:
          'Department already exists'
      });

    }


    const department =
      await Department.create({
        name,
        description
      });


    res.status(201).json({
      message:
        'Department added successfully',
      department
    });

  } catch (error) {

    console.error(
      'ADD department error:',
      error
    );

    res.status(500).json({
      message:
        'Failed to add department'
    });

  }

});


// UPDATE

router.put('/:id', async (req, res) => {

  try {

    const department =
      await Department.findByIdAndUpdate(

        req.params.id,

        {
          name:
            req.body.name,

          description:
            req.body.description
        },

        {
          new: true,
          runValidators: true
        }

      );


    if (!department) {

      return res.status(404).json({
        message:
          'Department not found'
      });

    }


    res.json({
      message:
        'Department updated successfully',
      department
    });

  } catch (error) {

    console.error(
      'UPDATE department error:',
      error
    );

    res.status(500).json({
      message:
        'Failed to update department'
    });

  }

});


// DELETE

router.delete('/:id', async (req, res) => {

  try {

    const department =
      await Department.findByIdAndDelete(
        req.params.id
      );


    if (!department) {

      return res.status(404).json({
        message:
          'Department not found'
      });

    }


    res.json({
      message:
        'Department deleted successfully'
    });

  } catch (error) {

    console.error(
      'DELETE department error:',
      error
    );

    res.status(500).json({
      message:
        'Failed to delete department'
    });

  }

});


module.exports = router;