const express = require ("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());


const employeeRoutes = require ("./routes/employeeRoutes");
const reviewRoutes = require ("./routes/reviewRoutes");
const authRoutes = require ("./routes/authRoutes");

app.use("/api/employees", employeeRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/auth", authRoutes);


mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser : true,
    useUnifiedTopology : true,
})

.then(() => console.log("MongoDB Atlas Connected"))
.catch((err) => console.log("MongoDB connection error:", err));

app.listen(PORT , () => console.log(`Server running on http://localhost: ${PORT}`));









