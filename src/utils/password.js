const argon2 = require("argon2");

const hashPassword = async (password) => {
  try {
    // Hash the password using Argon2id (recommended)
    const hashedPassword = await argon2.hash(password, {
      type: argon2.argon2id, // Use Argon2id (recommended for most scenarios)
      memoryCost: 2 ** 16, // 64MB of memory (adjustable based on your needs)
      timeCost: 5, // Number of iterations (tune for performance/security)
      parallelism: 1, // Number of parallel threads (1 for simplicity)
    });

    return hashedPassword;
  } catch (error) {
    throw new Error("Error hashing password: " + error.message);
  }
};

const comparePassword = async (password, hashedPassword) => {
  try {
    // Verify if the provided password matches the stored hash
    return await argon2.verify(hashedPassword, password);
  } catch (error) {
    throw new Error("Error comparing password: " + error.message);
  }
};
module.exports = { hashPassword, comparePassword };
