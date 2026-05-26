const router = require("express").Router();
const User = require("../../models/User");
const jwt = require("jsonwebtoken");

// POST /api/users/register
router.post("/register", async (req, res) => {
  try {
    const user = await User.create(req.body);

    const token = jwt.sign(
      { data: { _id: user._id, username: user.username, email: user.email } },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.status(201).json({
      message: "User registered successfully.",
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(400).json({
      message: "Failed to register user.",
      error: err.message,
    });
  }
});

// POST /api/users/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const validPassword = await user.isCorrectPassword(password);

    if (!validPassword) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign(
      { data: { _id: user._id, username: user.username, email: user.email } },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.status(200).json({
      message: "Login successful.",
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to log in.",
      error: err.message,
    });
  }
});

module.exports = router;