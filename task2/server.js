const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();

app.use(express.json());
const SECRET_KEY = "mysecretkey";
//Middleware to check token
function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token missing or invalid" });
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, SECRET_KEY);
  req.user = decoded; //store user info
}
//role-based access
function authorizeRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
}

app.post("/login", (req, res) => {
  const { username, role } = req.body;
  const token = jwt.sign({ username, role }, SECRET_KEY, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/profile", authenticateJWT, (req, res) => {
  res.json({ message: `Hello ${req.user.username}!`, role: req.user.role });
});

app.get("/admin", authenticateJWT, authorizeRole("admin"), (req, res) => {
  res.json({ message: "Welcome Admin!" });
});

app.get("/user", authenticateJWT, authorizeRole("user"), (req, res) => {
  res.json({ message: "Welcome User!" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
