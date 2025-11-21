import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
    const tables = db.getTables();
    return NextResponse.json(tables);
}
