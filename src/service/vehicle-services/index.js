const vehicleModel = require("../../model/Vehicle");

class VehicleServices {
  constructor() {
    this.vehicleModel = vehicleModel;
  }

  async createVehicle(reqObj, userId) {
    try {
      const vehicle = await this.vehicleModel.create({
        userId,
        vehicleName: reqObj.vehicleName,
        vehicleNumber: reqObj.vehicleNumber,
        capacity: reqObj.capacity,
        noOfTyres: reqObj.noOfTyres,
        startLoc: reqObj.startLoc,
        destination: reqObj.destination,
        date: new Date(reqObj.date),
      });

      // formula to calculate the approx time a trip would take time
      const rideDuration =
        Math.abs(
          parseInt(reqObj.startLoc.pincode) -
            parseInt(reqObj.destination.pincode)
        ) % 24;
      const endDate = new Date(vehicle.date);
      endDate.setHours(endDate.getHours() + rideDuration);

      vehicle.rideDuration = rideDuration;
      vehicle.endTime = endDate;
      await vehicle.save();

      if (!vehicle) {
        return {
          success: false,
          message: "Vehicle not created",
        };
      }

      return {
        success: true,
        message: "Vehicle created successfully",
        data: vehicle,
      };
    } catch (error) {
      return {
        success: false,
        message: error,
      };
    }
  }

  async getVehicles(userId) {
    try {
      const vehicle = await this.vehicleModel.find({ userId });
      if (!vehicle || vehicle.length === 0) {
        return {
          success: false,
          message: "Vehicle not found",
        };
      }

      return {
        success: true,
        message: "Vehicle found successfully",
        data: vehicle,
      };
    } catch (error) {
      return {
        success: false,
        message: error,
      };
    }
  }
  async getFilterVehicles(capacity, startPincode, endPincode, date) {
    try {
      const query = {
        availability: true,
      };

      if (capacity) query.capacity = { $gte: capacity };
      if (startPincode) query["startLoc.pincode"] = startPincode;
      if (endPincode) query["destination.pincode"] = endPincode;
      if (date) {
        const parsedDate = new Date(date);
        if (!isNaN(parsedDate.getTime())) {
          query.date = parsedDate;
        } else {
          // Optional: handle invalid date
          throw new Error(
            'Invalid date format. Use "YYYY-MM-DD HH:mm" format.'
          );
        }
      }
      // console.log("query", query);
      const vehicle = await this.vehicleModel.find(query);

      // console.log("vehicle", vehicle);
      if (!vehicle || vehicle.length === 0) {
        return {
          success: false,
          message: "Vehicle not found",
        };
      }

      return {
        success: true,
        message: "Vehicle found successfully",
        data: vehicle,
      };
    } catch (error) {
      return {
        success: false,
        message: error,
      };
    }
  }
}

module.exports = new VehicleServices();
