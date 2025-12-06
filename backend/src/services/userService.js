const User = require('../models/User');
const logService = require('./logService');

const listUsers = async ({ page = 1, limit = 10, search = '' }) => {
  const sanitizedPage = Math.max(1, parseInt(page, 10) || 1);
  const sanitizedLimit = Math.min(50, Math.max(1, parseInt(limit, 10) || 10));

  const filter = search
    ? {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
        ],
      }
    : {};

  const [total, users] = await Promise.all([
    User.countDocuments(filter),
    User.find(filter)
      .sort({ createdAt: -1 })
      .skip((sanitizedPage - 1) * sanitizedLimit)
      .limit(sanitizedLimit)
      .select('-password')
      .lean(),
  ]);

  return {
    data: users,
    page: sanitizedPage,
    limit: sanitizedLimit,
    total,
    totalPages: Math.ceil(total / sanitizedLimit) || 1,
  };
};

const createUser = async (payload, actorId, ip) => {
  const { name, email, password, role = 'user', isActive = true } = payload;
  if (!name || !email || !password) {
    const err = new Error('Name, email, and password are required');
    err.status = 400;
    throw err;
  }

  const existing = await User.findOne({ email });
  if (existing) {
    const err = new Error('Email already exists');
    err.status = 409;
    throw err;
  }

  const user = new User({ name, email, password, role, isActive });
  await user.save();
  await logService.logActivity(actorId, 'Create User', `Created user ${user.email}`, ip);

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
  };
};

const updateUser = async (id, payload, actorId, ip) => {
  const { name, email, role, isActive, password } = payload;

  const user = await User.findById(id).select('+password');
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  if (name) user.name = name;
  if (email) user.email = email;
  if (role) user.role = role;
  if (typeof isActive === 'boolean') user.isActive = isActive;
  if (password) user.password = password;

  await user.save();
  await logService.logActivity(actorId, 'Update User', `Updated user ${user.email}`, ip);

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

const deleteUser = async (id, actorId, ip) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  await logService.logActivity(actorId, 'Delete User', `Deleted user ${user.email}`, ip);

  return { message: 'User deleted', id: user._id };
};

module.exports = {
  listUsers,
  createUser,
  updateUser,
  deleteUser,
};
