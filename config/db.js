import mongoose from "mongoose";

export const connectionDB = async () => {
  let DB_URI = "";

  if (process.env.NODE_ENV === "DEVELOPMENT") DB_URI = process.env.DB_LOCAL_URI;
  if (process.env.NODE_ENV === "PRODUCTION") DB_URI = process.env.DB_URI;
  const conn = await mongoose.connect(DB_URI);

  console.log(`DB is connected on ${conn.connection.host}`);
};
