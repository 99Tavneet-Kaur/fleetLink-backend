"use strict";
const jwt = require("jsonwebtoken");
const config = require("../config/index");

module.exports = {
  createUserJwtToken: async (tokenData) => {
    return jwt.sign(tokenData, config.userTokenInfo.secretKey, {
      issuer: config.userTokenInfo.issuer,
      audience: config.userTokenInfo.audience,
      algorithm: config.userTokenInfo.algorithm,
      expiresIn: config.userTokenInfo.expiresIn,
    });
  },
};
