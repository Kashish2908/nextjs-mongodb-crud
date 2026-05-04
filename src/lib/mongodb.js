import mongoose, { Error } from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if(!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable');
}

// cached connection for MongoDB

let cached = global.mongoose;
test