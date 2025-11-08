"use client";

import Link from "next/link";
import { predictIPO } from "@/lib/predict";

export default function IPOCard({ ipo }: { ipo: any }) {
  const id = ipo.searchId || ipo.symbol;
  const { suggestion, expectedListingGainPercent } = predictIPO(ipo);

  return (
    <Link href={`/ipo/${id}`} className="block">
      <div className="rounded-2xl p-5 backdrop-blur-lg bg-white/40 border border-white/60 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition cursor-pointer text-gray-800">
        <h2 className="text-lg font-semibold text-gray-900">{ipo.companyName}</h2>

        <p className="mt-1 text-sm text-gray-700">
          Expected Listing Gain:{" "}
          <span className="font-semibold text-gray-900">{expectedListingGainPercent}%</span>
        </p>

        <span
          className={`mt-4 inline-block px-3 py-1 text-xs rounded-full font-medium ${
            suggestion.includes("Apply")
              ? "bg-green-100 text-green-700"
              : suggestion.includes("Cautious")
              ? "bg-yellow-100 text-yellow-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {suggestion}
        </span>
      </div>
    </Link>
  );
}
