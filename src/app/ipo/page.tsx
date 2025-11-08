"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { predictIPO } from "@/lib/predict";

export default function IPOPage({ params }: { params: { id: string } }) {
  const [ipo, setIpo] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/ipo");
      const json = await res.json();
      const list = json?.data?.list || [];

      const found = list.find((x: any) =>
        x.searchId?.toLowerCase() === params.id.toLowerCase()
      );

      setIpo(found || null);
    }
    load();
  }, [params.id]);

  if (!ipo) return <div className="p-6">Loading...</div>;

  const result = predictIPO(ipo);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#dfe9f3] to-[#ffffff] p-8 text-gray-900">
  <h1 className="text-4xl font-extrabold text-center mb-10 tracking-tight text-gray-900 drop-shadow">
    Live IPO Tracker
  </h1>

      <div className="rounded-2xl p-6 backdrop-blur-xl bg-white/30 border border-white/40 shadow-xl">
        <p><b>Suggestion:</b> {result.suggestion}</p>
        <p><b>Confidence Score:</b> {result.score}</p>
        <p><b>Expected Listing Gain:</b> {result.expectedListingGainPercent}%</p>

        <h3 className="mt-4 font-semibold">Reasons:</h3>
        <ul className="list-disc pl-6 text-sm">
          {result.reasons.map((r: any, i: number) => <li key={i}>{r}</li>)}
        </ul>
      </div>
    </main>
  );
}
