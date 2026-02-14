const Message = require("./message.model");
const User = require("../auth/user.model");
const { encrypt, decrypt } = require("../../utils/encryption");

// Send Message
exports.sendMessage = async (req, res) => {
  const { receiverEmail, message } = req.body;

  const user = await User.findOne({ email: receiverEmail });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const encryptedMessage = encrypt(message);

  await Message.create({
    content: encryptedMessage,
    receiverId: user._id
  });

  res.json({ message: "Message sent securely 🔐" });
};

// Get My Messages (Decrypt)
exports.getMessages = async (req, res) => {
  const { email } = req.query;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const messages = await Message.find({ receiverId: user._id });

  const decryptedMessages = messages.map(msg => ({
    id: msg._id,
    content: decrypt(msg.content),
    createdAt: msg.createdAt
  }));

  res.json(decryptedMessages);
};
