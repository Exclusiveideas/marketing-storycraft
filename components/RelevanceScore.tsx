"use client";

export default function RelevanceScore({ score }: { score: number }) {
  const color =
    score >= 8
      ? "text-green-400 bg-green-500/20"
      : score >= 5
        ? "text-yellow-400 bg-yellow-500/20"
        : "text-red-400 bg-red-500/20";

  return (
    <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${color}`}>
      {score}
    </span>
  );
}
