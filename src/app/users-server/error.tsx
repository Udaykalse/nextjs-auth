"use client";

import { useEffect } from "react";

export default function Error({ error }: { error: Error }) {
  useEffect(() => {
    console.log(error);
  }, [error]);
  return (
    <div className="flex item-center justify-center h-screen bg-pink">
      <div className="text-2xl text-red-500">Error fetching users Data</div>
    </div>
  );
}
