const express = require("express");
const router = express.Router();
const booking = require("../controller/booking-controller");
const userAuthentication = require("../middleware/userAuthentication");

router.use(userAuthentication);
router.route("/create-booking").post(booking.createBooking);
router.route("/get-booking").get(booking.getBooking);

module.exports = router;
