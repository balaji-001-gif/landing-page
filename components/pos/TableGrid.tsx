import { Table } from "@/lib/db";
import { cn } from "@/lib/utils";
import { Users } from "lucide-react";

interface TableGridProps {
    tables: Table[];
    selectedTableId: number | null;
    onSelectTable: (id: number) => void;
}

export function TableGrid({ tables, selectedTableId, onSelectTable }: TableGridProps) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 overflow-y-auto h-full content-start">
            {tables.map((table) => (
                <button
                    key={table.id}
                    onClick={() => onSelectTable(table.id)}
                    className={cn(
                        "relative flex flex-col items-center justify-center p-6 rounded-xl border transition-all duration-200",
                        "hover:scale-105 active:scale-95",
                        selectedTableId === table.id
                            ? "bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/30"
                            : "bg-slate-800/50 border-slate-700 text-slate-200 hover:bg-slate-700/50",
                        table.status === 'occupied' && selectedTableId !== table.id && "border-orange-500/50 bg-orange-500/10 text-orange-200",
                        table.status === 'reserved' && selectedTableId !== table.id && "border-yellow-500/50 bg-yellow-500/10 text-yellow-200"
                    )}
                >
                    <div className="absolute top-2 right-2 flex items-center space-x-1 text-xs opacity-70">
                        <Users size={12} />
                        <span>{table.seats}</span>
                    </div>
                    <span className="text-2xl font-bold mb-1">{table.name}</span>
                    <span className="text-xs uppercase tracking-wider opacity-60">{table.status}</span>
                </button>
            ))}
        </div>
    );
}
