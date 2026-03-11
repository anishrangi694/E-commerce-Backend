import dotenv from 'dotenv';

dotenv.config();

const PORT= process.env.PORT;
const DB_URL= process.env.DB_URL;
const CLOUD_NAME=process.env.CLOUD_NAME;
const API_KEY=process.env.API_KEY;
const API_SECRET= process.env.API_SECRET;
const JWT_SECRET= process.env.JWT_SECRET


export {
    PORT,
    DB_URL,
    API_KEY,
    CLOUD_NAME,
    API_SECRET,
    JWT_SECRET
}