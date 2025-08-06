import { withAuth } from "@/middlewares/authmiddleware";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export const POST = withAuth(async (req: any) => {
  try {
    const { postId, text } = await req.json();

    if (!postId || !text) {
      return NextResponse.json({ error: "postId and text are required" }, { status: 400 });
    }

    const comment = await prisma.comment.create({
      data: {
        text,
        post: { connect: { id: postId } },
        user: { connect: { id: req.user.userId } },
      },
      include: {
        user: { select: { username: true } },
        post: { select: { id: true, title: true } },
      },
    });

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    console.error("Comment creation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
});

