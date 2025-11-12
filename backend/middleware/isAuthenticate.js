import jwt from 'jsonwebtoken';
import User from '../model/auth.Model.js';

const isAuthenticate = async (req, res, next) => {
    const isAuth = req.headers.authorization;
    if (!isAuth || !isAuth.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const token = isAuth.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select("-password");
        if (!user) {
            return res.status(401).json({ message: "Unauthorized: User not found" });
        }
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
};

export default isAuthenticate;