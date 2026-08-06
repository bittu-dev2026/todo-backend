function logger(req, res, next) {
    console.log(
        `request received on`
    );
   next();
}
module.exports = logger;