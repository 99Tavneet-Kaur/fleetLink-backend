const userModel = require("../../model/User");
const password = require("../../utils/password");
const jwt = require("../../utils/jwtToken");

class UserServices {
  constructor() {
    this.userModel = userModel;
  }

  async createUser(reqObj) {
    try {
      const user = await this.userModel.create({
        name: reqObj.name,
        email: reqObj.email,
        phone: reqObj.phone,
        password: await password.hashPassword(reqObj.password),
      });
      if (!user) {
        return {
          success: false,
          message: "User could not be created!",
        };
      }
      return {
        success: true,
        message: "User created successfully",
        data: user,
      };
    } catch (error) {
      return {
        success: false,
        message: error,
      };
    }
  }

  async login(reqObj) {
    try {
      const user = await userModel.findOne({ email: reqObj.email });
      if (!user) {
        return {
          success: false,
          message: "User not found",
        };
      }
      const passMatch = await password.comparePassword(
        reqObj.password,
        user.password
      );

      if (!passMatch) {
        return {
          success: false,
          message: "Password does not match",
        };
      }
      return {
        success: true,
        message: "User successfully logged in",
        data: {
          user,
          token: await jwt.createUserJwtToken({ id: user._id }),
        },
      };
    } catch (error) {
      return {
        success: false,
        message: error,
      };
    }
  }
}

module.exports = new UserServices();
