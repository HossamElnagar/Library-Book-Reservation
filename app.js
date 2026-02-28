require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
app.use(express.json());
app.use(express.urlencoded());

const connectDB = async () => {
  //bug// no try and catch exists
  //fix// adding try and ctach to handle the errors
  try{
     await mongoose.connect(process.env.DB_URL);
  console.log("DB Connected");
  }catch(error){
    console.log("DB did not Connect server error")
  }
 
};
connectDB();

app.use("/api", bookRoutes);

//add port from .env
const PORT = process.env.PORT ||3000
app.listen(PORT, () => console.log(`Library Server Running at port${PORT}`));
