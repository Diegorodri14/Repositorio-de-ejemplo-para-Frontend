import mongoose from "mongoose";
import { config } from "./config.js";
import { seedDatabase } from "./src/data/seedDatabase.js";

export const databaseState = {
  isConnected: false,
};

export async function connectDatabase() {
  try {
    await mongoose.connect(config.mongoUri, {
      serverSelectionTimeoutMS: 2500,
    });

    databaseState.isConnected = true;
    console.log("MongoDB conectado");
    await seedDatabase();
  } catch (error) {
    databaseState.isConnected = false;
    console.log("MongoDB no disponible, usando datos en memoria para la demo");
  }
}

mongoose.connection.on("disconnected", () => {
  databaseState.isConnected = false;
});
