export const protectAdmin = (req, res, next) => {
    const token = req.header('x-admin-token');

    // Checking against an environment variable or a fallback secret
    if (token && token === (process.env.ADMIN_SECRET || 'supersecretapp')) {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized, invalid or missing admin token' });
    }
};
