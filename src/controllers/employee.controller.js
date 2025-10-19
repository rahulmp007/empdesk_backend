const { formatResponse } = require('../utils/response');
const employeeService = require('../services/employee.service');
const { HTTP_STATUS } = require('../config/constants');

class EmployeeController {

  async getEmployees(req, res, next) {
    try {
      const employees = await employeeService.getAllEmployees();
      return res.status(HTTP_STATUS.OK).json(
        formatResponse(true, 'Fetched employees successfully', employees)
      );
    } catch (err) {
      return next(err);
    }
  }


  async createEmployee(req, res, next) {
    try {
      await employeeService.createEmployee(req.body);
      return res.status(HTTP_STATUS.CREATED).json(
        formatResponse(true, 'Employee registered successfully', result)
      );
    } catch (err) {
      return next(err);
    }
  }

  async seed(req, res, next) {
    try {
      const seeded = await employeeService.seedEmployees();
      return res.status(HTTP_STATUS.CREATED).json(
        formatResponse(true, 'Employee data seeded successfully', result)
      );

    } catch (err) {
      return next(err);
    }
  }
}


module.exports = new EmployeeController();
