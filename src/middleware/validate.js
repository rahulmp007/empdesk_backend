const Joi = require('joi');
const { formatResponse } = require('../utils/response');

const employeeSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  position: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().allow(null, ''),
  isActive: Joi.boolean().default(true),
  dateOfJoining: Joi.date().required(),
});

function validateBody(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
      return formatResponse(error,'Validation failed', error.details.map((d) => d.message));
    }
    req.body = value;
    return next();
  };
}

module.exports = { validateBody, employeeSchema };
