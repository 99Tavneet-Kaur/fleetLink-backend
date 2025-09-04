"use strict";
const app = require("./app.js");
const config = require("./config/index.js");

const Port = config.Port || 5000;

let server = app.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});

// Handle server startup errors
server.on("error", (error) => {
  console.error("Server startup error:", error.message);
  process.exit(1); // Exit the process on startup failure
});
process.on("SIGINT", async () => {
  console.log("SIGINT received: Shutting down gracefully");

  // Close the server and perform cleanup tasks
  if (server) {
    server.close(async () => {
      console.log("Express server closed");

      // Close Mongoose connection
      try {
        await mongoose.disconnect();
        console.log("Mongoose connection closed");
      } catch (error) {
        console.error("Error closing Mongoose connection:", error.message);
      }

      process.exit(0); // Exit the process gracefully
    });
  } else {
    process.exit(0); // If server is not defined, exit directly
  }
});
