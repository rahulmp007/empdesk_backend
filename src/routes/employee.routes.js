const express = require('express');
const employeeController = require('../controllers/employee.controller');
const { validateBody, employeeSchema } = require('../middleware/validate');


const router = express.Router();

router.get('/',  employeeController.getEmployees);
router.post('/', validateBody(employeeSchema), employeeController.createEmployee);


module.exports = router;
