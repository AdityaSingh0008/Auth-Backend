const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const saltRound = 10;
const secretKey = process.env.JWT_SECRET || "acharya";

let arr = []; // in-memory database (resets on server restart)

const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password are required" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ msg: "Password must be at least 6 characters" });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const account = arr.find((item) => item.email === normalizedEmail);
    if (account) {
      return res.status(409).json({ msg: "This email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, saltRound);

    arr.push({ email: normalizedEmail, password: hashedPassword });

    const token = jwt.sign({ user: normalizedEmail }, secretKey, {
      expiresIn: "365d",
    });

    return res
      .status(201)
      .json({ msg: "User registered successfully", token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error during registration" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password are required" });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const account = arr.find((item) => item.email === normalizedEmail);

    if (!account) {
      return res.status(404).json({ msg: "User is not registered" });
    }

    const isMatch = await bcrypt.compare(password, account.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "Password is incorrect" });
    }

    const token = jwt.sign({ user: normalizedEmail }, secretKey, {
      expiresIn: "365d",
    });

    return res.status(200).json({ msg: "User logged in successfully", token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error during login" });
  }
};

const home = (req, res) => {
  res.status(200).json({ msg: "This is the Home page" });
};

const dashboard = (req, res) => {
  res.status(200).json({ msg: "Welcome to Dashboard", user: req.user });
};

module.exports = { login, register, home, dashboard };
