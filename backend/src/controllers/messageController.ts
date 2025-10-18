import prisma from "../config/database.js";

export const sendMessage = async (req: any, res: any) => {
  try {
    const { conversationId, authorId, content } = req.body;
    const file = req.file;

    let fileUrl, fileName, fileType;

    if (file) {
      fileUrl = `/uploads/${file.filename}`;
      fileName = file.originalname;
      fileType = file.mimetype;
    }

    const message = await prisma.message.create({
      data: {
        content: content || null,
        fileUrl: fileUrl || null,
        fileName: fileName || null,
        fileType: fileType || null,
        author: { connect: { id: authorId } },
        conversation: { connect: { id: conversationId } },
      },
      include: {
        author: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    res.status(201).json(message);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Échec de l'envoi du message" });
  }
};

export const getConversationMessages = async (req: any, res: any) => {
  try {
    const { conversationId } = req.params;
    const { cursor } = req.query;
    const messages = await prisma.message.findMany({
      where: {
        conversationId: conversationId,
      },
      include: {
        author: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 50,
      cursor: cursor ? { id: cursor } : undefined,
      skip: cursor ? 1 : 0,
    } as any);

    res.status(200).json(messages.reverse());
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Échec de la récupération des messages" });
  }
};
