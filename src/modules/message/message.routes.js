const express = require("express");
const controller = require("./message.controller");

const router = express.Router();

router.post("/send", controller.sendMessage);
router.get("/my-messages", controller.getMessages);

module.exports = router;
