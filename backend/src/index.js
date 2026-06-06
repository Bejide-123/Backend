import dotenv from 'dotenv';
import connectDB from './config/database.js';
import app from './app.js';


dotenv.config({
      path: './.env'
});

const startServer = async () => {
      try{
            await connectDB();
      } catch (error) {
            console.error('Failed to connect to the database:', error);
            process.exit(1);
      }
      const PORT = process.env.PORT || 5000;
      app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
      });
      
};

startServer();