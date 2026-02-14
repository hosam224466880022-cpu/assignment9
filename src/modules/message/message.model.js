const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  content: String,
  receiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

module.exports = mongoose.model("Message", messageSchema);
