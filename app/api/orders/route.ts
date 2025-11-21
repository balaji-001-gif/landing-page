import { NextResponse } from 'next/server';
import { db, Order } from '@/lib/db';

export async function GET() {
    const orders = db.getOrders();
    return NextResponse.json(orders);
}

export async function POST(request: Request) {
    const body = await request.json();

    const newOrder: Order = {
        id: Math.random().toString(36).substring(7),
        createdAt: new Date().toISOString(),
        status: 'pending',
        ...body
    };

    const createdOrder = db.addOrder(newOrder);
    return NextResponse.json(createdOrder);
}

export async function PUT(request: Request) {
    const body = await request.json();
    const { id, status } = body;
    const updatedOrder = db.updateOrderStatus(id, status);
    return NextResponse.json(updatedOrder);
}
