import { useEffect, useRef, useState } from "react";

export default function useFetchCommentsForPost(postId, serverPostId) {
  const [isLoading, setisLoading] = useState(false);
  const [comments, setComments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (serverPostId) return;

    let abort = new AbortController();

    const fetchComments = async function (postId) {
      if (String(postId).trim().length === 0) {
        setComments([]);
        return;
      }

      try {
        setisLoading(true);
        setComments([]);

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${postId}/comments`,
          { signal: abort.signal }
        );
        const data = await response.json();

        if (!response.ok) {
          setComments(null);
          throw new Error(
            "Une erreur est survenue lors du chargement des commentaires."
          );
        }

        setComments(data);
      } catch (err) {
        setError(err);
      } finally {
        setisLoading(false);
      }
    };

    fetchComments(postId);

    return () => {
      abort.abort();
    };
  }, [postId, serverPostId]);

  return { isLoading, error, comments, setComments };
}
