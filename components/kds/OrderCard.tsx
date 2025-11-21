import { Order } from "@/lib/db";
import { cn } from "@/lib/utils";
import { Clock, CheckCircle2, ChefHat } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface OrderCardProps {
    order: Order;
    onUpdateStatus: (orderId: string, status: Order['status']) => void;
}

export function OrderCard({ order, onUpdateStatus }: OrderCardProps) {
    const elapsed = formatDistanceToNow(new Date(order.createdAt), { addSuffix: true });

    const statusColors = {
        pending: "border-l-4 border-l-yellow-500 bg-slate-800/50",
        preparing: "border-l-4 border-l-blue-500 bg-slate-800/50",
        ready: "border-l-4 border-l-green-500 bg-green-900/20",
        served: "opacity-50 bg-slate-900/50",
        paid: "opacity-30 bg-slate-900/30"
    };

    return (
        <div className={cn(
            "flex flex-col rounded-lg border border-slate-700 shadow-lg overflow-hidden transition-all",
            statusColors[order.status] || "bg-slate-800"
        )}>
            <div className="flex items-center justify-between bg-slate-900/50 p-3 border-b border-slate-700/50">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-lg text-white">Table {order.tableId}</span>
                    <span className="text-xs text-slate-400">#{order.id.slice(0, 4)}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock size={12} />
                    <span>{elapsed}</span>
                </div>
            </div>

            <div className="flex-1 p-4 space-y-2">
                {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start text-sm">
                        <div className="flex gap-2">
                            <span className="font-bold text-slate-200">{item.quantity}x</span>
                            <span className="text-slate-300">{item.name}</span>
                        </div>
                        {item.notes && (
                            <p className="text-xs text-yellow-400 italic mt-1 ml-6">{item.notes}</p>
                        )}
                    </div>
                ))}
            </div>

            <div className="p-3 bg-slate-900/30 border-t border-slate-700/50 flex gap-2">
                {order.status === 'pending' && (
                    <button
                        onClick={() => onUpdateStatus(order.id, 'preparing')}
                        className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                        <ChefHat size={16} /> Start
                    </button>
                )}
                {order.status === 'preparing' && (
                    <button
                        onClick={() => onUpdateStatus(order.id, 'ready')}
                        className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2 rounded text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                        <CheckCircle2 size={16} /> Ready
                    </button>
                )}
                {order.status === 'ready' && (
                    <button
                        onClick={() => onUpdateStatus(order.id, 'served')}
                        className="flex-1 bg-slate-600 hover:bg-slate-500 text-white py-2 rounded text-sm font-medium transition-colors"
                    >
                        Mark Served
                    </button>
                )}
            </div>
        </div>
    );
}
