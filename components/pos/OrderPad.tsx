import { MenuItem, OrderItem } from "@/lib/db";
import { cn, formatCurrency } from "@/lib/utils";
import { Minus, Plus, Trash2, ChefHat, CreditCard } from "lucide-react";

interface OrderPadProps {
    items: OrderItem[];
    tableId: number | null;
    onUpdateQuantity: (index: number, delta: number) => void;
    onRemoveItem: (index: number) => void;
    onSubmitOrder: () => void;
    isSubmitting: boolean;
}

export function OrderPad({
    items,
    tableId,
    onUpdateQuantity,
    onRemoveItem,
    onSubmitOrder,
    isSubmitting
}: OrderPadProps) {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (!tableId) {
        return (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center text-slate-400">
                <div className="mb-4 rounded-full bg-slate-800 p-6">
                    <ChefHat size={48} className="opacity-50" />
                </div>
                <p className="text-lg font-medium">Select a table to start</p>
            </div>
        );
    }

    return (
        <div className="flex h-full flex-col bg-slate-900/50 border-l border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 p-4">
                <h2 className="text-lg font-semibold text-slate-100">Table {tableId}</h2>
                <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-400">
                    New Order
                </span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {items.length === 0 ? (
                    <div className="flex h-40 flex-col items-center justify-center text-slate-500">
                        <p>No items yet</p>
                    </div>
                ) : (
                    items.map((item, index) => (
                        <div key={`${item.menuId}-${index}`} className="flex items-start justify-between gap-3 rounded-lg bg-slate-800/40 p-3">
                            <div className="flex-1">
                                <div className="flex justify-between">
                                    <h4 className="font-medium text-slate-200">{item.name}</h4>
                                    <p className="text-sm font-semibold text-slate-100">{formatCurrency(item.price * item.quantity)}</p>
                                </div>

                                <div className="mt-2 flex items-center gap-3">
                                    <div className="flex items-center rounded-md bg-slate-900 border border-slate-700">
                                        <button
                                            onClick={() => onUpdateQuantity(index, -1)}
                                            className="p-1 hover:text-indigo-400 transition-colors"
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
                                        <button
                                            onClick={() => onUpdateQuantity(index, 1)}
                                            className="p-1 hover:text-indigo-400 transition-colors"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => onRemoveItem(index)}
                                        className="ml-auto text-slate-500 hover:text-red-400 transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="border-t border-slate-800 bg-slate-900/80 p-4 backdrop-blur-sm">
                <div className="mb-4 space-y-2">
                    <div className="flex justify-between text-sm text-slate-400">
                        <span>Subtotal</span>
                        <span>{formatCurrency(total)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-slate-400">
                        <span>Tax (10%)</span>
                        <span>{formatCurrency(total * 0.1)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-white">
                        <span>Total</span>
                        <span>{formatCurrency(total * 1.1)}</span>
                    </div>
                </div>

                <button
                    onClick={onSubmitOrder}
                    disabled={items.length === 0 || isSubmitting}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 font-bold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? (
                        "Sending..."
                    ) : (
                        <>
                            <span>Send to Kitchen</span>
                            <ChefHat size={20} />
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
