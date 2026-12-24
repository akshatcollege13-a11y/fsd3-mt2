const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  const dbName = process.env.DB_NAME || "CampusComplaintDB";

  if (!mongoUri) {
    throw new Error(
      "MONGO_URI is missing in environment variables. Copy .env.example to .env and configure your MongoDB URI."
    );
  }

  const conn = await mongoose.connect(mongoUri, {
    dbName
  });

  console.log(
    `MongoDB Connected: ${conn.connection.host} (Database: ${conn.connection.name})`
  );
  return conn;
};

module.exports = connectDB;
