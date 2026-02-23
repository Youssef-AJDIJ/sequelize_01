// En tu archivo de middlewares o al inicio del servidor
const isAuthenticated = (req, res, next) => {
    console.log("Sesión actual:", req.session); // Útil para debuggear
    if (req.session && req.session.isAuthenticated) {
        return next();
    }
    res.status(401).json({ success: false, message: "No autorizado" });
};
