import jwt from 'jsonwebtoken';
import dbConnect from '../../../../lib/db';
import User from '../../../../models/User';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const SECRET_KEY = process.env.NEXTAUTH_SECRET || 'dev-secret-key';

export async function GET(req) {
    try {
        await dbConnect();

        // Get cookie
        // Note: cookies() is async in newer Next.js versions, but in 14 it's sync-like or async depending on usage. 
        // Safest to await if possible or check docs. For Next 13/14 App Router, cookies() is a helper.
        const cookieStore = await cookies();
        const token = cookieStore.get('auth-token');

        if (!token) {
            return NextResponse.json(null, { status: 200 }); // Not logged in
        }

        try {
            const decoded = jwt.verify(token.value, SECRET_KEY);
            const currentUser = await User.findById(decoded.userId).select('-password');

            if (!currentUser) {
                return NextResponse.json(null, { status: 200 });
            }

            return NextResponse.json(currentUser);
        } catch (err) {
            // Invalid token
            return NextResponse.json(null, { status: 200 });
        }

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
