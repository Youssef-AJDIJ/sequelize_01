const router = require("express").Router();
const Model = require("../models");


// singup route
router.post("/signup", async (req, res) => {
  const { username, email, password, confirmPassword } = req.body;
  try {
    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: "Passwords do not match" });
    }
    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }
    const newUser = await Model.User.create({
      username: username,
      email: email,
      password: password,
    });
    res.status(201).json({ success: true, message: "User created successfully", user: newUser });
  } catch (error) {
    res.status(500).json({ success: false, message: "An error occurred while creating the user", error: error.message });
  }
});

// login route
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await Model.User.findOne({ where: { email: email } });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    if (password !== user.password) {
      return res.status(400).json({ success: false, message: "Invalid password" });
    }

    req.session.userId = user.id; // Guarda el ID del usuario en la sesión
    req.session.username = user.username; // Guarda el nombre de usuario en la sesión
    req.session.isAuthenticated = true; // Marca la sesión como autenticada
    // Guardamos explícitamente
    // req.session.save((err) => {
    //   if (err) {
    //     return res.status(500).json({ message: "Error al crear sesión" });
    //   }
    //   res.status(200).json({
    //     success: true,
    //     message: "Login successful",
    //     user: { id: user.id, username: user.username }
    //   });
    // });

    res.status(200).json({ success: true, message: "Login successful", user: user });



  } catch (error) {
    res.status(500).json({ success: false, message: "An error occurred during login", error: error.message });
  }
});

// En tu router de auth o user
router.get("/check-session", (req, res) => {
  if (req.session && req.session.isAuthenticated) {
    return res.json({ 
      isLoggedIn: true, 
      user: { username: req.session.username } 
    });
  }
  res.json({ isLoggedIn: false });
});
module.exports = router;