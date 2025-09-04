const UserServices = require("../../service/users-services");
const responseHandler = require("../../utils/customResponse");

module.exports = {
  createUser: async (req, res) => {
    try {
      const response = await UserServices.createUser(req.body);
      if (!response.success) {
        return responseHandler.error(
          res,
          {
            success: response.success,
            message: response.message,
            data: response.data,
          },
          400
        );
      }
      return responseHandler.success(
        res,
        {
          success: response.success,
          message: response.message,
          data: response.data,
        },
        200
      );
    } catch (error) {
      return responseHandler.error(
        res,
        { success: error.success, message: error.message },
        500
      );
    }
  },

  login: async (req, res) => {
    try {
      const response = await UserServices.login(req.body);

      if (!response.success) {
        return responseHandler.error(
          res,
          {
            success: response.success,
            message: response.message,
            data: response.data,
          },
          400
        );
      }
      return responseHandler.success(
        res,
        {
          success: response.success,
          message: response.message,
          data: response.data,
        },
        200
      );
    } catch (error) {
      return responseHandler.error(
        res,
        { success: error.success, message: error.message },
        500
      );
    }
  },
};
