import { withAuth } from "@/middlewares/authmiddleware";
import prisma from "@/lib/prisma";

export const GET = withAuth(async (req: any) => {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const take = 5;
  const skip = (page - 1) * take;

  const posts = await prisma.post.findMany({
    skip,
    take,
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { username: true } },
      comments: { include: { user: { select: { username: true } } } }
    }
  });

  return Response.json(posts);
});

export const POST = withAuth(async (req: any) => {
  const { title, content } = await req.json();

  if (!title || !content) {
    return Response.json({ error: "Title and content required" }, { status: 400 });
  }

  const post = await prisma.post.create({
    data: {
      title,
      content,
      user: { connect: { id: req.user.userId } }
    }
  });

  return Response.json(post, { status: 201 });
});

