import jwt from 'jsonwebtoken';

const userauth = async (req, res, next) => {
    // Accept token from cookie or Authorization header (Bearer <token>)
    let {token} = req.cookies;
    // Debug: log token presence and origin for troubleshooting
    console.log('[userauth] Origin:', req.headers.origin, 'Cookie token present:', !!token);

    if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized: No token provided" });
    }

    try {
        const tokenDecoded = jwt.verify(token, process.env.JWT_SECRET);
        const id = tokenDecoded && (tokenDecoded.id || tokenDecoded.userId || tokenDecoded._id);
        if (id) {
            // set both locations so controllers that read req.body.userId still work
            req.userId = id;
            if (!req.body) req.body = {};
            req.body.userId = id;
        } else {
            return res.status(401).json({ success: false, message: "Unauthorized: Invalid token payload" });
        }
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "Unauthorized: Invalid token" });
    }
};

export default userauth;