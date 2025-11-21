import { db } from "@/lib/db";
import { format } from "date-fns";
import { notFound } from "next/navigation";

interface KotPageProps {
    params: {
        orderId: string;
    };
}

export default function KotPage({ params }: KotPageProps) {
    const orders = db.getOrders();
    const order = orders.find(o => o.id === params.orderId);

    if (!order) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white text-black p-8 font-mono">
            <div className="max-w-[300px] mx-auto border border-black p-4">
                <div className="text-center border-b border-black pb-4 mb-4">
                    <h1 className="text-xl font-bold uppercase">Kitchen Ticket</h1>
                    <p className="text-sm mt-1">{format(new Date(order.createdAt), 'dd/MM/yyyy HH:mm')}</p>
                </div>

                <div className="mb-4 flex justify-between items-center font-bold text-lg">
                    <span>Table: {order.tableId}</span>
                    <span>#{order.id.slice(0, 4)}</span>
                </div>

                <div className="space-y-2 border-b border-black pb-4 mb-4">
                    {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-start">
                            <div className="flex gap-2">
                                <span className="font-bold">{item.quantity}</span>
                                <span>{item.name}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {order.items.some(i => i.notes) && (
                    <div className="border-b border-black pb-4 mb-4">
                        <p className="font-bold mb-1">Notes:</p>
                        {order.items.filter(i => i.notes).map((item, idx) => (
                            <p key={idx} className="text-sm">- {item.name}: {item.notes}</p>
                        ))}
                    </div>
                )}

                <div className="text-center text-sm">
                    <p>*** END OF TICKET ***</p>
                </div>
            </div>

            <div className="print:hidden text-center mt-8">
                <button
                    onClick={() => window.print()}
                    className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
                >
                    Print Ticket
                </button>
            </div>
        </div>
    );
}
