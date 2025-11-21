import { MenuItem } from "@/lib/db";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";

interface MenuGridProps {
    menu: MenuItem[];
    onAddItem: (item: MenuItem) => void;
}

export function MenuGrid({ menu, onAddItem }: MenuGridProps) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 overflow-y-auto h-full content-start">
            {menu.map((item) => (
                <button
                    key={item.id}
                    onClick={() => onAddItem(item)}
                    className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-700 bg-slate-800/50 text-left transition-all hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/20"
                >
                    <div className="relative h-32 w-full overflow-hidden bg-slate-900">
                        <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                        <div className="absolute bottom-2 right-2 rounded-full bg-indigo-600 px-2 py-1 text-xs font-bold text-white shadow-sm">
                            {formatCurrency(item.price)}
                        </div>
                    </div>
                    <div className="p-3">
                        <h3 className="font-semibold text-slate-100 line-clamp-1">{item.name}</h3>
                        <p className="text-xs text-slate-400 line-clamp-2 mt-1">{item.description}</p>
                    </div>
                </button>
            ))}
        </div>
    );
}
