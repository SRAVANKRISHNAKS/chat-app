import Message from '../models/Message.js';

export const sendMessage = async ( req, res ) => {
  try {
    const { receiver, text } = req.body;

    const message = await Message.create({
      sender: req.user.id,
      receiver,
      text
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

export const getMessages = async (req, res) => {
  const otherUser = req.params.userId;

  const messages = await Message.find({
    $or: [
      {
        sender: req.user.id,
        receiver: otherUser
      },
      {
        sender: otherUser,
        receiver: req.user.id
      }
    ]
  }).sort({createdAt: 1});

  res.json(messages);
}