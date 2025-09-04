module.exports = {
  dbUri: "mongodb://localhost:27017/fleetLink",
  Port: 5000,

  userTokenInfo: {
    secretKey: "jdfjwb874352fhjewbfhdjfjdjddhufed9835",
    issuer: "FleetLink",
    audience: "localhost:5000",
    algorithm: "HS256",
    expiresIn: "1y",
  },
};
