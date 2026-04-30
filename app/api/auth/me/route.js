import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
// This endpoint is useful because your frontend can ask: 
// "Who is the current logged in user?" and get back the user info if they are logged in, 
// or null if they are not. This allows you to show different UI based on whether the user is logged in or not, 
// and also to have access to the user's info (like name and email)
// without having to ask them to log in again on the frontend.
export async function GET() {
    const user = await getCurrentUser();

    if (!user) {
        return NextResponse.json(
            { user: null },
            { status: 401 }
        );
    }

    return NextResponse.json({
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            purchaseCount: user.purchaseCount,
            totalSpent: user.totalSpent,
        },
    });
}