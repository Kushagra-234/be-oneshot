// main entry file
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});
import app from "./app.js";
import { connectDB } from "./configs/database.js";

const startServer = async () => {
  try {
    await connectDB();
    // returns HTTP server
    const server = app.listen(process.env.PORT || 8000, () => {
      console.log("port is", process.env.PORT);
    });
    server.on("error", (error) => {
      console.log("error");
    });
  } catch (e) {
    console.error("error", e);
  }
};

startServer();
