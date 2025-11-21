"use client";

import { useState, useEffect } from "react";
import { Order } from "@/lib/db";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft, Printer, Receipt } from "lucide-react";
import { format } from "date-fns";

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        fetch('/api/orders')
            .then(res => res.json())
            .then(data => setOrders(data.reverse())); // Newest first
    }, []);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/50 p-4 backdrop-blur-md sticky top-0">
                <div className="flex items-center gap-4">
                    <Link href="/" className="rounded-lg p-2 hover:bg-slate-800 transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                        Orders History
                    </h1>
                </div>
            </header>

            <main className="p-6 max-w-6xl mx-auto">
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider font-medium">
                            <tr>
                                <th className="p-4">Order ID</th>
                                <th className="p-4">Time</th>
                                <th className="p-4">Table</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 text-right">Total</th>
                                <th className="p-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-slate-800/30 transition-colors">
                                    <td className="p-4 font-mono text-slate-300">#{order.id.slice(0, 6)}</td>
                                    <td className="p-4 text-slate-300">{format(new Date(order.createdAt), 'MMM d, HH:mm')}</td>
                                    <td className="p-4 font-medium">Table {order.tableId}</td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                      ${order.status === 'paid' ? 'bg-green-900/30 text-green-400' :
                                                order.status === 'served' ? 'bg-blue-900/30 text-blue-400' :
                                                    'bg-yellow-900/30 text-yellow-400'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right font-bold text-slate-200">{formatCurrency(order.total)}</td>
                                    <td className="p-4 flex justify-center gap-2">
                                        <Link
                                            href={`/kot/${order.id}`}
                                            target="_blank"
                                            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                                            title="Print KOT"
                                        >
                                            <Printer size={18} />
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
