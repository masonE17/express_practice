function logger(req, res, next) {
    console.log(`Request Method: ${req.method}, URL: ${req.url}`);
    next();
}

export default logger;