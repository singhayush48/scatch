const jwt = require("jsonwebtoken");

function genrateToken(user) {
  const secret = process.env.JWT_KEY || "dev_secret";
  return jwt.sign(
    { email: user.email, id: user._id },
    secret,
    { expiresIn: "7d" }
  );
}

module.exports = { genrateToken };