import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectToDatabase from './db/db.js';
import User from './models/User.js';
import bcrypt from 'bcryptjs';
import authRouter from './routes/auth.js';
import departmentRouter from './routes/department.js';
import employeeRouter from './routes/employee.js';
import leaveRouter from './routes/leave.js';
import dashboardRouter from './routes/dashboard.js';
import hrRouter from './routes/hr.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Create default admin user if not exists
const createDefaultAdmin = async () => {
  try {
    const admin = await User.findOne({ email: "admin@gmail.com" });
    if (!admin) {
      const hashPassword = await bcrypt.hash("admin", 10);
      const newAdmin = new User({
        name: "Admin",
        email: "admin@gmail.com",
        password: hashPassword,
        role: "admin"
      });
      await newAdmin.save();
      console.log("Default admin user created (admin@gmail.com / admin)");
    } else {
      console.log("Admin user already exists");
    }
  } catch (error) {
    console.log("Error creating admin:", error.message);
  }
};

// Connect to database and create admin
connectToDatabase().then(() => {
  createDefaultAdmin();
});

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRouter);
app.use('/api/department', departmentRouter);
app.use('/api/employee', employeeRouter);
app.use('/api/leave', leaveRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/hr', hrRouter);

app.get('/', (req, res) => {
  res.send('HRMS Backend is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
