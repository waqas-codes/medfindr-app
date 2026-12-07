import mongoose from 'mongoose';

const connectDB = async () => {
  // const mongoUri = process.env.MONGODB_URI;
  console.log("mongoURl",process.env.MONGODB_URI)

  // if (!mongoUri) {
  //   throw new Error('MONGODB_URI is not defined in environment variables.');
  // }

  const connectionInstance = await mongoose.connect(mongoUri);
  console.log(`MongoDB connected: ${connectionInstance.connection.host}`);
  return connectionInstance;
};

export default connectDB;
