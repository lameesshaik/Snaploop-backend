module.exports = (req, res, next) => {

    const apiKey = req.headers["x-api-key"];

    if (!apiKey) {
        return res.status(401).json({
            message: "API Key Missing"
        });
    }

    if (apiKey !== "snaploop123") {
        return res.status(403).json({
            message: "Invalid API Key"
        });
    }

    next();

};