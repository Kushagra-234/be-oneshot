import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}`,
    );

    console.log(`mongodb conenction is live under ${mongoose.connection.host}`);
  } catch (e) {
    console.error("mongoDB error", e);
    process.exit(1);
  }
};
