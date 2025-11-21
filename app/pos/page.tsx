import { db } from "@/lib/db";
import PosClient from "@/components/pos/PosClient";

export const dynamic = 'force-dynamic';

export default function PosPage() {
    const tables = db.getTables();
    const menu = db.getMenu();

    return <PosClient initialTables={tables} initialMenu={menu} />;
}
