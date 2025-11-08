"use client";

import { useEffect, useState } from "react";
import IPOCard from "@/components/IPOCard";

export default function Home() {
  const [ipos, setIpos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const res = await fetch("/api/ipo");
      const json = await res.json();
      setIpos(json?.data?.list || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, Number(process.env.NEXT_PUBLIC_POLL_INTERVAL_MS || 30000));
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#dfe9f3] to-[#ffffff] p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Live IPO Tracker</h1>

      {loading ? (
        <p className="text-center text-gray-600">Loading IPOs...</p>
      ) : ipos.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {ipos.map((ipo, i) => (
            <IPOCard key={i} ipo={ipo} index={i} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">No IPOs available right now.</p>
      )}

      <p className="text-xs text-center text-gray-500 mt-8">
        Educational purpose only — not financial advice.
      </p>
    </main>
  );
}
