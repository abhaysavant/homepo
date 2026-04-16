let jwt = require('jsonwebtoken');

function Auth(...roles) {
    return (req, res, next) => {

        let token = req.cookies?.accessToken;
        let refresh = req.cookies?.refreshToken;

        try {
            if (token) {
                let decoded = jwt.verify(token, process.env.ACCESS_TOKEN);

                if (!roles.includes(decoded.role)) {
                    return res.json({ success: false, message: "Unauthorized User" });
                }

                req.id = decoded.id;
                req.role = decoded.role;

                return next();
            }

            throw new Error("No access token");

        } catch (error) {

            try {

                if (!refresh) {
                    return res.json({ success: false, message: "Refresh token not provided" });
                }

                let decoded = jwt.verify(refresh, process.env.REFRESH_TOKEN);

                if (!roles.includes(decoded.role)) {
                    return res.json({ success: false, message: "Unauthorized User" });
                }

                let newAccessToken = jwt.sign(
                    { id: decoded.id, role: decoded.role },
                    process.env.ACCESS_TOKEN,
                    { expiresIn: "15m" }
                );

                res.cookie("accessToken", newAccessToken, {
                    httpOnly: true,
                    secure: false,
                    maxAge: 15 * 60 * 1000
                });

                req.id = decoded.id;
                req.role = decoded.role;

                return next();

            } catch (err) {
                return res.json({
                    success: false,
                    message: "Refresh token invalid or expired"
                });
            }
        }
    }
}

module.exports = { Auth };