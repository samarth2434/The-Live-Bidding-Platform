import bcrypt from 'bcryptjs';

// In-memory user storage (replace with database in production)
let users = [];
let userIdCounter = 1;

// Initialize with default admin and test users
export const initializeUsers = async () => {
  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('user123', 10);
  
  users = [
    {
      id: userIdCounter++,
      username: 'admin',
      email: 'admin@auction.com',
      password: adminPassword,
      role: 'admin',
      createdAt: new Date()
    },
    {
      id: userIdCounter++,
      username: 'testuser',
      email: 'user@auction.com',
      password: userPassword,
      role: 'user',
      createdAt: new Date()
    }
  ];
  
  console.log('👥 Initialized users: admin/admin123, testuser/user123');
};

export const createUser = async (userData) => {
  const hashedPassword = await bcrypt.hash(userData.password, 10);
  
  const newUser = {
    id: userIdCounter++,
    username: userData.username,
    email: userData.email,
    password: hashedPassword,
    role: userData.role || 'user',
    createdAt: new Date()
  };
  
  users.push(newUser);
  return { ...newUser, password: undefined }; // Don't return password
};

export const findUserByEmail = (email) => {
  return users.find(user => user.email === email);
};

export const findUserByUsername = (username) => {
  return users.find(user => user.username === username);
};

export const findUserById = (id) => {
  return users.find(user => user.id === id);
};

export const validatePassword = async (plainPassword, hashedPassword) => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};

export const getAllUsers = () => {
  return users.map(user => ({ ...user, password: undefined }));
};