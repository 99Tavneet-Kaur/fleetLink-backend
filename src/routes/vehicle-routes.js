const express = require("express");
const router = express.Router();
const vehicle = require("../controller/vehicle-controller");
const userAuthentication = require("../middleware/userAuthentication");

router.route("/get-filter-vehicle").get(vehicle.getFilterVehicle);

router.use(userAuthentication);
router.route("/create-vehicle").post(vehicle.createVehicle);
router.route("/get-vehicle").get(vehicle.getVehicle);

module.exports = router;
