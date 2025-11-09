const userModel = require("../models/usermodel");
const bcrypt = require("bcrypt");
const { genrateToken } = require("../utils/genrateToken");
const usermodel = require("../models/usermodel");

module.exports.registerUser = async (req, res) => {
  const { email, password, fullname } = req.body;
  if (!email || !password || !fullname) {
    return res.redirect("/users/register");
  }

  try {
    const existing = await userModel.findOne({ email });
    if (existing) {
      req.flash('error', 'User already exists');
      return res.redirect("/");
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const newUser = await userModel.create({
      email,
      password: hash,
      fullname,
    });

    const token = genrateToken(newUser);
    res.cookie("token", token, { httpOnly: true, sameSite: "lax" });
    return res.status(201).send("user created successfully");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
};

// ...existing code...
module.exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      req.flash('error', 'Invalid credentials');
      return res.redirect('/users/login');
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      req.flash('error', 'Invalid credentials');
      return res.redirect('/users/login');
    }

    const token = genrateToken(user);
    // set cookie for next requests; use httpOnly and sameSite for safety
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax', path: '/' });
    return res.redirect('/shop');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Server error');
    return res.redirect('/users/login');
  }
};

module.exports.logOut = (req, res) => {
  res.clearCookie('token', { path: '/' });
  req.flash('success', 'Logged out');
  return res.redirect('/');
};
