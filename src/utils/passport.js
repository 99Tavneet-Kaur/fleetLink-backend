const passport = require("passport");
const { Strategy: JwtStrategy, ExtractJwt } = require("passport-jwt");
const config = require("../config/index");

const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: config.userTokenInfo.secretKey,
  issuer: config.userTokenInfo.issuer,
  audience: config.userTokenInfo.audience,
};

passport.use(
  new JwtStrategy(jwtOptions, (jwtPayload, done) => {
    try {
      return done(null, jwtPayload);
    } catch (err) {
      return done(err, false);
    }
  })
);

module.exports = passport;
