"use client";

import { useState } from "react";

export default function LinkedInPost({ post }: { post: string }) {
  const [copied, setCopied] = useState(false);

  const wordCount = post.split(/\s+/).filter(Boolean).length;

  async function handleCopy() {
    await navigator.clipboard.writeText(post);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium text-white">LinkedIn Post</h3>
        <button
          onClick={handleCopy}
          className="rounded-lg px-3 py-1 text-xs font-medium text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
        >
          {copied ? "Copied!" : "Copy Post"}
        </button>
      </div>
      <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4">
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-200">
          {post}
        </p>
        <div className="mt-3 text-xs text-gray-600">{wordCount} words</div>
      </div>
    </div>
  );
}
