const bookingModel = require("../../model/Booking");
const vehicleModel = require("../../model/Vehicle");

class BookingServices {
  constructor() {
    this.bookingModel = bookingModel;
    this.vehicleModel = vehicleModel;
  }

  async createBooking(reqObj, userId) {
    try {
      const booking = await this.bookingModel.create({
        vehicleId: reqObj.vehicleId,
        bookingUserId: userId,
        capacity: reqObj.capacity,
        fromLoc: reqObj.fromLoc,
        toLoc: reqObj.toLoc,
        date: new Date(reqObj.date),
      });
      const rideDuration =
        Math.abs(
          parseInt(reqObj.fromLoc.pincode) - parseInt(reqObj.toLoc.pincode)
        ) % 24;
      const endDate = new Date(booking.date);
      endDate.setHours(endDate.getHours() + rideDuration);

      booking.rideDuration = rideDuration;
      booking.endTime = endDate;
      await booking.save();

      const vehicle = await this.vehicleModel.findByIdAndUpdate(
        reqObj.vehicleId,
        {
          availability: false,
        },
        { new: true }
      );
      if (!booking) {
        return {
          success: false,
          message: "Booking couldn't be booked",
        };
      }
      return {
        success: true,
        message: "Booking successfully done",
        data: { booking, vehicle },
      };
    } catch (error) {
      return {
        success: false,
        message: error,
      };
    }
  }

  async getBooking(userId) {
    try {
      const booking = await this.bookingModel.find({
        bookingUserId: userId,
      });
      if (!booking) {
        return {
          success: false,
          message: "Booking not found",
        };
      }
      return {
        success: true,
        message: "Booking successfully fetched",
        data: booking,
      };
    } catch (error) {
      return {
        success: false,
        message: error,
      };
    }
  }
}

module.exports = new BookingServices();
