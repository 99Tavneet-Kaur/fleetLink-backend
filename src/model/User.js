const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      default: "",
    },
    password: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// userSchema.pre("save", async function (next) {
//   try {
//     if (!this.isModified("password")) {
//       return next();
//     }
//     this.password = await argon2.hash(this.password, {
//       type: argon2.argon2id,
//       memoryCost: 2 ** 16,
//       timeCost: 5,
//       parallelism: 1,
//     });
//     next();
//   } catch (err) {
//     next(err);
//   }
// });
module.exports = mongoose.model("user", userSchema);
