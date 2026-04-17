const jwt = require('jsonwebtoken');


const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: "Токен відсутній" });

    jwt.verify(token, process.env.JWT_ACCESS_SECRET, (err, user) => {
        if (err) return res.status(403).json({ message: "Токен недійсний" });
        req.user = user;
        next();
    });
};


const authorize = (allowedRoles) => {
    return (req, res, next) => {

        if (!allowedRoles.includes(req.user.role)) {
            console.log(`[AUDIT] Відмова в доступі! Користувач ${req.user.id} з роллю ${req.user.role} намагався зайти в ${req.originalUrl}`);
            return res.status(403).json({ message: "У вас немає прав для цієї дії" });
        }
        next();
    };
};

module.exports = { authenticateToken, authorize };