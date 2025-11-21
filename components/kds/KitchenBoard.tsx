"use client";

import { useState, useEffect } from "react";
import { Order } from "@/lib/db";
import { OrderCard } from "./OrderCard";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";

export default function KitchenBoard() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const res = await fetch('/api/orders');
            if (res.ok) {
                const data = await res.json();
                // Filter out served/paid orders for the main board, or keep them for history
                // For KDS, usually we want to see active orders
                const activeOrders = data.filter((o: Order) => ['pending', 'preparing', 'ready'].includes(o.status));
                setOrders(activeOrders);
            }
        } catch (error) {
            console.error("Failed to fetch orders", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleUpdateStatus = async (orderId: string, status: Order['status']) => {
        try {
            const res = await fetch('/api/orders', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: orderId, status })
            });

            if (res.ok) {
                fetchOrders(); // Refresh immediately
            }
        } catch (error) {
            console.error("Failed to update status", error);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
            <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/50 p-4 backdrop-blur-md sticky top-0 z-10">
                <div className="flex items-center gap-4">
                    <Link href="/" className="rounded-lg p-2 hover:bg-slate-800 transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-orange-400">
                        Kitchen Display System
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex gap-2 text-sm">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Pending</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Preparing</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Ready</span>
                    </div>
                    <button onClick={fetchOrders} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
                        <RefreshCw size={20} />
                    </button>
                </div>
            </header>

            <main className="flex-1 p-6 overflow-y-auto">
                {loading ? (
                    <div className="flex h-full items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
                    </div>
                ) : orders.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-slate-500 opacity-50">
                        <ChefHat size={64} className="mb-4" />
                        <p className="text-xl font-medium">All caught up!</p>
                        <p>No active orders in the kitchen.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {orders.map(order => (
                            <OrderCard
                                key={order.id}
                                order={order}
                                onUpdateStatus={handleUpdateStatus}
                            />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
