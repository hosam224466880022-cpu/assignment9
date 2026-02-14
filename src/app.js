require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(express.json());

app.use("/auth", require("./modules/auth/auth.routes"));
app.use("/auth", require("./modules/auth/auth.routes"));
app.use("/message", require("./modules/message/message.routes"));


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

