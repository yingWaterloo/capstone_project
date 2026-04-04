const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../models/User');
const Employee = require('../models/Employee');
const auth = require('../middleware/auth');

function createToken(user) {
  return jwt.sign(
    {
      id: user._id,
      email: user.email
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
}

const resolvers = {
  Query: {
    hello: () => 'Hello GraphQL',

    getAllEmployees: async (_, __, context) => {
      auth(context.token);
      return await Employee.find().sort({ createdAt: -1 });
    },

    searchEmployeeById: async (_, { id }, context) => {
      auth(context.token);
      const employee = await Employee.findById(id);
      if (!employee) {
        throw new Error('Employee not found');
      }
      return employee;
    },

    searchEmployees: async (_, { department, position }, context) => {
      auth(context.token);

      const filter = {};

      if (department && department.trim() !== '') {
        filter.department = { $regex: department, $options: 'i' };
      }

      if (position && position.trim() !== '') {
        filter.position = { $regex: position, $options: 'i' };
      }

      return await Employee.find(filter).sort({ createdAt: -1 });
    },

    me: async (_, __, context) => {
      const decoded = auth(context.token);
      const user = await User.findById(decoded.id);
      if (!user) {
        throw new Error('User not found');
      }
      return user;
    }
  },

  Mutation: {
    signup: async (_, { input }) => {
      const { username, email, password } = input;

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error('User already exists with this email');
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = new User({
        username,
        email,
        password: hashedPassword
      });

      await newUser.save();
      return newUser;
    },

    login: async (_, { input }) => {
      const { email, password } = input;

      const user = await User.findOne({ email });
      if (!user) {
        throw new Error('Invalid email or password');
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        throw new Error('Invalid email or password');
      }

      const token = createToken(user);

      return {
        token,
        user
      };
    },

    addEmployee: async (_, { input }, context) => {
      auth(context.token);

      const exists = await Employee.findOne({ email: input.email });
      if (exists) {
        throw new Error('Employee already exists with this email');
      }

      const employee = new Employee(input);
      await employee.save();
      return employee;
    },

    updateEmployeeById: async (_, { id, input }, context) => {
      auth(context.token);

      const employee = await Employee.findById(id);
      if (!employee) {
        throw new Error('Employee not found');
      }

      if (input.email && input.email !== employee.email) {
        const emailExists = await Employee.findOne({ email: input.email });
        if (emailExists) {
          throw new Error('Another employee already uses this email');
        }
      }

      const updatedEmployee = await Employee.findByIdAndUpdate(id, input, {
        new: true,
        runValidators: true
      });

      return updatedEmployee;
    },

    deleteEmployeeById: async (_, { id }, context) => {
      auth(context.token);

      const employee = await Employee.findById(id);
      if (!employee) {
        throw new Error('Employee not found');
      }

      await Employee.findByIdAndDelete(id);
      return employee;
    }
  }
};

module.exports = resolvers;