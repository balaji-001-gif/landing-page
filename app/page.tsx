import Link from "next/link";
import { LayoutGrid, ChefHat, Receipt } from "lucide-react";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0f172a] to-black">
            <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex mb-12">
                <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
                    Modern Restaurant OS
                </p>
            </div>

            <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-to-br before:from-indigo-500 before:to-purple-500 before:opacity-10 before:blur-3xl after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-to-t after:from-cyan-500 after:to-blue-500 after:opacity-10 after:blur-3xl z-[-1]">
                <h1 className="text-6xl font-bold text-center mb-8 text-gradient">
                    Restaurant OS
                </h1>
            </div>

            <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-3 lg:text-left gap-6">
                <Link
                    href="/pos"
                    className="group rounded-lg border border-transparent px-5 py-4 transition-all hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:backdrop-blur-sm"
                >
                    <div className="mb-3 inline-block p-3 rounded-lg bg-indigo-500/20 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                        <LayoutGrid size={32} />
                    </div>
                    <h2 className={`mb-3 text-2xl font-semibold`}>
                        POS Terminal{" "}
                        <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                            -&gt;
                        </span>
                    </h2>
                    <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
                        Manage tables, take orders, and process payments.
                    </p>
                </Link>

                <Link
                    href="/kds"
                    className="group rounded-lg border border-transparent px-5 py-4 transition-all hover:border-pink-500/30 hover:bg-pink-500/10 hover:backdrop-blur-sm"
                >
                    <div className="mb-3 inline-block p-3 rounded-lg bg-pink-500/20 text-pink-400 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                        <ChefHat size={32} />
                    </div>
                    <h2 className={`mb-3 text-2xl font-semibold`}>
                        Kitchen Display{" "}
                        <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                            -&gt;
                        </span>
                    </h2>
                    <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
                        Real-time order management for kitchen staff.
                    </p>
                </Link>

                <Link
                    href="/orders"
                    className="group rounded-lg border border-transparent px-5 py-4 transition-all hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:backdrop-blur-sm"
                >
                    <div className="mb-3 inline-block p-3 rounded-lg bg-cyan-500/20 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                        <Receipt size={32} />
                    </div>
                    <h2 className={`mb-3 text-2xl font-semibold`}>
                        Orders History{" "}
                        <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                            -&gt;
                        </span>
                    </h2>
                    <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
                        View past orders and print receipts.
                    </p>
                </Link>
            </div>
        </main>
    );
}
