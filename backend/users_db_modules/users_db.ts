import mongoose from "mongoose";

// Connect to DB
export async function connectMdb(uri: string) {
    await mongoose.connect(uri);
    console.log("Connected to DB");
}

// Disconnect from DB
export async function disconnectMdb() {
    await mongoose.disconnect();
    console.log("Disconnected from DB");
}