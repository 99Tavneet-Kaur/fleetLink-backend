const express = require("express");
const router = express.Router();
const users = require("../controller/user-controller");

router.route("/create-user").post(users.createUser);
router.route("/login").post(users.login);

module.exports = router;
