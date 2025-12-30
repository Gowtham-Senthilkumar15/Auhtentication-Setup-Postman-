const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { usersDB } = require("../db/couch");
const { signupSchema, loginSchema } = require("../validators/auth.validator");

exports.signup = async (req, res) => {
  try {
    const { error } = signupSchema.validate(req.body);
    if (error)
      return res.status(400).json({ error: error.details[0].message });

    const {
      firstName,
      lastName,
      age,
      mobile,
      address,
      gender,
      email,
      password
    } = req.body;

    // Check if user exists
    try {
      await usersDB.get(email);
      return res.status(400).json({ message: "User already exists" });
    } catch {}

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
      _id: email,
      firstName,
      lastName,
      age,
      mobile,
      address,
      gender,
      email,
      password: hashedPassword,
      createdAt: new Date()
    };

    await usersDB.insert(user);

    res.status(201).json({ message: "Signup successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error)
      return res.status(400).json({ error: error.details[0].message });

    const { email, password } = req.body;

    const user = await usersDB.get(email);

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(401).json({ message: "Invalid credentials" });
  }
};


exports.logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false, // true if HTTPS
    sameSite: "strict"
  });

  res.json({ message: "Logout successful" });
};

