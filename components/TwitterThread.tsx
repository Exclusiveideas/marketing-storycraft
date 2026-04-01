"use client";

import { useState } from "react";

export default function TwitterThread({ thread }: { thread: string }) {
  const [copied, setCopied] = useState(false);

  // Split thread into individual tweets by the numbering pattern
  const tweets = thread
    .split(/\n(?=\d+[/\/])/)
    .map((t) => t.trim())
    .filter(Boolean);

  async function copyAll() {
    await navigator.clipboard.writeText(thread);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function copyTweet(text: string) {
    await navigator.clipboard.writeText(text);
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium text-white">Twitter/X Thread</h3>
        <button
          onClick={copyAll}
          className="rounded-lg px-3 py-1 text-xs font-medium text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
        >
          {copied ? "Copied!" : "Copy Thread"}
        </button>
      </div>
      <div className="space-y-2">
        {tweets.map((tweet, i) => (
          <div
            key={i}
            className="group relative rounded-lg border border-gray-800 bg-gray-900/50 p-3"
          >
            <p className="whitespace-pre-wrap text-sm text-gray-200">{tweet}</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-gray-600">{tweet.length} chars</span>
              <button
                onClick={() => copyTweet(tweet)}
                className="text-xs text-gray-500 opacity-0 transition-opacity group-hover:opacity-100 hover:text-white"
              >
                Copy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
