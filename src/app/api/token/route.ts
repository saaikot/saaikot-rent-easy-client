// src/app/api/token/route.ts
import { auth } from "@/lib/auth";
import jwt from "jsonwebtoken";

export async function GET(request: Request) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session) {
      return Response.json({ message: "unauthorized" }, { status: 401 });
    }

    const token = jwt.sign(
      { email: session.user.email, id: session.user.id },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    );

    return Response.json({ token });
  } catch (error) {
    console.error("Token generation error:", error); // 👈 Fixed unused variable warning
    return Response.json({ error: "Internal Error" }, { status: 500 });
  }
}