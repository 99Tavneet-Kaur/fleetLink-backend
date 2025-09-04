const bookingService = require("../../service/booking-service");
const responseHandler = require("../../utils/customResponse");

module.exports = {
  createBooking: async (req, res) => {
    try {
      const response = await bookingService.createBooking(
        req.body,
        req.user.id
      );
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

  getBooking: async (req, res) => {
    try {
      const response = await bookingService.getBooking(req.user.id);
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
