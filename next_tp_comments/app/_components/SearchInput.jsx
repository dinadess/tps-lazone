"use client";

import React from "react";

export default function SearchInput({ query, setQuery }) {
  return (
    <div>
      <label htmlFor="commentId">Enter post id to get comments for: </label>
      <input
        type="text"
        name="commentId"
        id="commentId"
        className="h-12 rounded border"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}
