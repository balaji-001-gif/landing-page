import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'store.json');

export type Table = {
    id: number;
    name: string;
    status: 'available' | 'occupied' | 'reserved';
    seats: number;
};

export type MenuItem = {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
    description: string;
};

export type OrderItem = {
    menuId: string;
    name: string;
    quantity: number;
    price: number;
    notes?: string;
};

export type Order = {
    id: string;
    tableId: number;
    items: OrderItem[];
    status: 'pending' | 'preparing' | 'ready' | 'served' | 'paid';
    total: number;
    createdAt: string;
};

export type DB = {
    tables: Table[];
    menu: MenuItem[];
    orders: Order[];
};

function readDb(): DB {
    if (!fs.existsSync(DB_PATH)) {
        return { tables: [], menu: [], orders: [] };
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
}

function writeDb(data: DB) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export const db = {
    getTables: () => readDb().tables,
    getMenu: () => readDb().menu,
    getOrders: () => readDb().orders,

    addOrder: (order: Order) => {
        const data = readDb();
        data.orders.push(order);
        // Update table status
        const tableIndex = data.tables.findIndex(t => t.id === order.tableId);
        if (tableIndex !== -1) {
            data.tables[tableIndex].status = 'occupied';
        }
        writeDb(data);
        return order;
    },

    updateOrderStatus: (orderId: string, status: Order['status']) => {
        const data = readDb();
        const orderIndex = data.orders.findIndex(o => o.id === orderId);
        if (orderIndex !== -1) {
            data.orders[orderIndex].status = status;

            // If paid, free up the table
            if (status === 'paid') {
                const tableId = data.orders[orderIndex].tableId;
                const tableIndex = data.tables.findIndex(t => t.id === tableId);
                if (tableIndex !== -1) {
                    // Check if there are other active orders for this table
                    const activeOrders = data.orders.filter(o => o.tableId === tableId && o.status !== 'paid' && o.id !== orderId);
                    if (activeOrders.length === 0) {
                        data.tables[tableIndex].status = 'available';
                    }
                }
            }

            writeDb(data);
            return data.orders[orderIndex];
        }
        return null;
    }
};
