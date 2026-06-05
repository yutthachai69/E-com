import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session?.user?.role || !['ADMIN', 'OPS'].includes(session.user.role)) {
        return NextResponse.json({ count: 0 });
    }

    const count = await prisma.order.count({
        where: { status: 'PENDING' },
    });

    return NextResponse.json({ count });
}
