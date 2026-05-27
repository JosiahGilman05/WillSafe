const findUserByEmail = require("../services/auth/findUserByEmail");
const createUser = require("../services/auth/createUser");
const verifyPassword = require("../services/auth/verifyPassword");

// REGISTER
const register = async (req, res) => {
  const { name, email, password, type } = req.body;

  // check if user exists
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    return res.status(400).json({
      message: "User already exists",
    });
  }

  // create user
  const user = await createUser(
    name,
    email,
    password,
    type
  );

  if (!user) {
    return res.status(500).json({
      message: "Server error",
    })
  }

  return res.status(201).json({
    message: "User created",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      type: user.type,
    },
  });
};

// LOGIN
const login = async (req, res) => {
  const { email, password } = req.body;

  // find user
  const user = await findUserByEmail(email);

  if (!user) {
    return res.status(400).json({
      message: "Invalid credentials",
    });
  }

  // compare password and generate token
  const token = await verifyPassword(password, user);

  if (!token) {
    return res.status(400).json({
      message: "Invalid credentials",
    });
  }

  return res.json({
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      type: user.type,
    },
  });
};

module.exports = {
  register,
  login,
};