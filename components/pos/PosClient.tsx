"use client";

import { useState, useEffect } from "react";
import { Table, MenuItem, OrderItem } from "@/lib/db";
import { TableGrid } from "./TableGrid";
import { MenuGrid } from "./MenuGrid";
import { OrderPad } from "./OrderPad";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PosClientProps {
    initialTables: Table[];
    initialMenu: MenuItem[];
}

export default function PosClient({ initialTables, initialMenu }: PosClientProps) {
    const [tables, setTables] = useState<Table[]>(initialTables);
    const [selectedTableId, setSelectedTableId] = useState<number | null>(null);
    const [currentOrder, setCurrentOrder] = useState<OrderItem[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Poll for table updates (simple real-time simulation)
    useEffect(() => {
        const interval = setInterval(async () => {
            const res = await fetch('/api/tables');
            if (res.ok) {
                const data = await res.json();
                setTables(data);
            }
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleTableSelect = (id: number) => {
        setSelectedTableId(id);
        // In a real app, we would fetch existing open order for this table here
        setCurrentOrder([]);
    };

    const handleAddItem = (item: MenuItem) => {
        if (!selectedTableId) return;

        setCurrentOrder(prev => {
            const existing = prev.findIndex(i => i.menuId === item.id);
            if (existing !== -1) {
                const updated = [...prev];
                updated[existing].quantity += 1;
                return updated;
            }
            return [...prev, {
                menuId: item.id,
                name: item.name,
                price: item.price,
                quantity: 1
            }];
        });
    };

    const handleUpdateQuantity = (index: number, delta: number) => {
        setCurrentOrder(prev => {
            const updated = [...prev];
            updated[index].quantity += delta;
            if (updated[index].quantity <= 0) {
                return prev.filter((_, i) => i !== index);
            }
            return updated;
        });
    };

    const handleRemoveItem = (index: number) => {
        setCurrentOrder(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmitOrder = async () => {
        if (!selectedTableId || currentOrder.length === 0) return;

        setIsSubmitting(true);
        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tableId: selectedTableId,
                    items: currentOrder,
                    total: currentOrder.reduce((sum, item) => sum + item.price * item.quantity, 0)
                })
            });

            if (res.ok) {
                // Clear order and refresh tables
                setCurrentOrder([]);
                setSelectedTableId(null);
                const tablesRes = await fetch('/api/tables');
                if (tablesRes.ok) {
                    setTables(await tablesRes.json());
                }
                alert("Order sent to kitchen!");
            }
        } catch (error) {
            console.error("Failed to submit order", error);
            alert("Failed to submit order");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex h-screen w-full overflow-hidden bg-slate-950 text-slate-100">
            {/* Left Sidebar: Tables & Menu */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/50 p-4 backdrop-blur-md">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="rounded-lg p-2 hover:bg-slate-800 transition-colors">
                            <ArrowLeft size={20} />
                        </Link>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                            POS Terminal
                        </h1>
                    </div>
                    <div className="text-sm text-slate-400">
                        {new Date().toLocaleTimeString()}
                    </div>
                </header>

                <div className="flex-1 flex overflow-hidden">
                    {/* Tables Area */}
                    <div className="w-1/3 border-r border-slate-800 bg-slate-900/30 flex flex-col">
                        <div className="p-4 pb-0">
                            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Tables</h2>
                        </div>
                        <TableGrid
                            tables={tables}
                            selectedTableId={selectedTableId}
                            onSelectTable={handleTableSelect}
                        />
                    </div>

                    {/* Menu Area */}
                    <div className="flex-1 flex flex-col bg-slate-900/10">
                        <div className="p-4 pb-0">
                            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Menu</h2>
                        </div>
                        <MenuGrid
                            menu={initialMenu}
                            onAddItem={handleAddItem}
                        />
                    </div>
                </div>
            </div>

            {/* Right Sidebar: Order Pad */}
            <div className="w-96 shrink-0 bg-slate-900 border-l border-slate-800 shadow-2xl">
                <OrderPad
                    items={currentOrder}
                    tableId={selectedTableId}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemoveItem={handleRemoveItem}
                    onSubmitOrder={handleSubmitOrder}
                    isSubmitting={isSubmitting}
                />
            </div>
        </div>
    );
}
