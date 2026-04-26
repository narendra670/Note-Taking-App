import mongoose from 'mongoose'

export const dbConnection = () => {
    mongoose.connect(process.env.MONGO_URI, {
        dbName: "Note-Taking-App",
    })
    .then(() => {
        console.log("connected to MongoDB");

    }).catch((error) => {
        console.log("error occuring while connecting to database", error);
    })
}