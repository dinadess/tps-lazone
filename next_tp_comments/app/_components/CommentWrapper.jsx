"use client";

import React, { useState } from "react";
import useFetchCommentsForPost from "../_hooks/useFetchCommentsForPost";
import SearchResult from "./SearchResult";
import SearchInput from "./SearchInput";
import ResetButton from "./ResetButton";

export default function CommentWrapper({ postId, initialComments }) {
  const [query, setQuery] = useState(postId);
  const [serverPostId, setServerPostId] = useState(postId);

  let { isLoading, error, comments, setComments } = useFetchCommentsForPost(
    query,
    serverPostId
  );

  if (query.length > 0 && serverPostId) {
    setServerPostId("");
  }

  const postComments = serverPostId ? initialComments : comments;

  const handleReset = function () {
    setQuery("");
    setComments([]);
  };

  return (
    <section className="flex flex-col gap-3 items-start">
      <SearchInput query={query} setQuery={setQuery} />

      <ResetButton onReset={handleReset} />

      <h2>Comments for post # {query}</h2>

      <SearchResult
        isLoading={isLoading}
        error={error}
        comments={postComments}
        query={query}
      />
    </section>
  );
}
