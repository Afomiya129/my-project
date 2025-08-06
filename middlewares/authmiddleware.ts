// middlewares/authMiddleware.ts
// middlewares/authMiddleware.ts
import { verifyToken } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export function withAuth(handler: any) {
  return async (req: NextRequest) => {
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    try {
      const payload = verifyToken(token);
      // @ts-ignore
      req.user = payload; // TypeScript might complain here but it's safe
      return handler(req);
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }
  };
}

