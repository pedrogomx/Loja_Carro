const csrf = require("csurf");

const csrfProtection = csrf({
  value: (req) => req.headers["x-csrf-token"] || req.body._csrf || req.query._csrf
});

module.exports = {
  csrfProtection
};
