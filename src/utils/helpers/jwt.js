const jwt = require('jsonwebtoken');

module.exports = function (dataObject, secretKey, expire) {
  return jwt.sign(dataObject, secretKey, { expiresIn: expire });
};
