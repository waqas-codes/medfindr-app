import 'dotenv/config';
import app from './app.js';
import connectDB from './config/db.js';

const PORT = process.env.PORT || 8000;

const startServer = async () => {
  console.log("hello",process.env.MONGODB_URI)
  try {
    if (process.env.MONGODB_URI) {
      await connectDB();
    } else {
      console.warn(
        'Warning: MONGODB_URI is not set. Starting Express server without a database connection.'
      );
    }

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
