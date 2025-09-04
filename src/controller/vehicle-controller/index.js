const vehicleServices = require("../../service/vehicle-services");
const responseHandler = require("../../utils/customResponse");

module.exports = {
  createVehicle: async (req, res) => {
    try {
      const response = await vehicleServices.createVehicle(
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

  getVehicle: async (req, res) => {
    try {
      const response = await vehicleServices.getVehicles(req.user.id);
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

  getFilterVehicle: async (req, res) => {
    try {
      const { capacity, startPincode, endPincode, date } = req.body;
      //   console.log("user", parseInt(req.query.capacity, 10));
      const response = await vehicleServices.getFilterVehicles(
        // req.user.id,s
        capacity,
        startPincode,
        endPincode,
        date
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
};
