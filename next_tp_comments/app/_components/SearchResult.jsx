"use client";

import CommentList from "./CommentList";

export default function SearchResult({ isLoading, error, comments, query }) {
  if (isLoading) {
    return <p>Fetching...</p>;
  } else if (error) {
    return <p>An error occured</p>;
  } else if (query && !isLoading && comments?.length === 0) {
    return <p>This post has no comments</p>;
  }
  return <CommentList comments={comments} />;
}
