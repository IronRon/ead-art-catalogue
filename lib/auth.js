import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export function createToken(user) {
    return jwt.sign(
        {
            userId: user._id.toString(),
            name: user.name,
            email: user.email,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d",
        }
    );
}

export async function getCurrentUser() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return null;
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        await connectDB();

        const user = await User.findById(decoded.userId).select("-passwordHash");

        if (!user) {
            return null;
        }

        return user;
    } catch (error) {
        return null;
    }
}