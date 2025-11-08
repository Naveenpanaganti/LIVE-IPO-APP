"use client";

export default function Page({ params }: { params: { id: string } }) {
  return (
    <div className="p-10 text-3xl font-bold">
      Detail Page Working ✅ <br />
      ID: {params.id}
    </div>
  );
}
