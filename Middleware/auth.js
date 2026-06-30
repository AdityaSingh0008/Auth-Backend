const jwt = require("jsonwebtoken");
const secretKey = process.env.JWT_SECRET || "acharya";

const auth = (req, res, next) => {
  const header = req.headers["authorization"];

  if (!header) {
    return res.status(401).json({ msg: "Authorization header is missing" });
  }

  const token = header.split(" ")[1];

  if (!token) {
    return res.status(401).json({ msg: "Token is missing" });
  }

  jwt.verify(token, secretKey, (err, validate) => {
    if (err) {
      return res.status(401).json({ msg: "Invalid or expired token" });
    }
    req.user = validate.user;
    return next();
  });
};

module.exports = auth;
