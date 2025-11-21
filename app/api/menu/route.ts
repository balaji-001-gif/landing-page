import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
    const menu = db.getMenu();
    return NextResponse.json(menu);
}
