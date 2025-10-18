import prisma from '../config/database.js';

export const createConversation = async (req:any, res:any) => {
  try {
    const { userIds, title } = req.body;

    const conversation = await prisma.conversation.create({
      data: {
        title: title || null,
        users: {
          create: userIds.map((userId: string) => ({
            user: { connect: { id: userId } }
          }))
        }
      },
      include: {
        users: {
          include: {
            user: {
              select: { id: true, name: true, email: true }
            }
          }
        },
        messages: {
          include: {
            author: {
              select: { id: true, name: true, email: true }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 50 
        }
      }
    });

    res.status(201).json(conversation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Échec de la création de la conversation" });
  }
};

export const getUserConversations = async (req:any, res:any) => {
  try {
    const userId = req.params.userId;

    const conversations = await prisma.conversation.findMany({
      where: {
        users: {
          some: {
            userId: userId
          }
        }
      },
      include: {
        users: {
          include: {
            user: {
              select: { id: true, name: true, email: true }
            }
          }
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1 
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json(conversations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Échec de la récupération des conversations" });
  }
};