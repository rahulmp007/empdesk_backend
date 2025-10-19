const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const EmployeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    position: { type: String, required: true, trim: true },
    department: { type: String, trim: true },
    role: {
      type: String,
      enum: ['employee', 'manager', 'admin'],
      default: 'employee'
    },
    phone: { type: String, trim: true },
    isActive: { type: Boolean, default: true },
    dateOfJoining: { type: Date, required: true },
    profileImage: { type: String, default: null },
    lastLogin: { type: Date },
    employeeId: { type: String, unique: true },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

EmployeeSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

EmployeeSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

EmployeeSchema.pre('save', function (next) {
  if (!this.employeeId) {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    this.employeeId = `EMP${year}${randomNum}`;
  }
  next();
});

const Employee = mongoose.model('Employee', EmployeeSchema);
module.exports = Employee;
