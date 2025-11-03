import CurrentLocale from "./_components/CurrentLocale";
import { LocaleProvider } from "./_contexts/LocaleProvider";
import CommentWrapper from "./_components/CommentWrapper";

const getRandomPostId = function () {
  return Math.round(Math.random() * 100);
};

export default async function Home() {
  const postId = getRandomPostId();
  let data;
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
    );
    data = await response.json();
  } catch (error) {
    console.log("Err : ", error);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="min-h-screen w-full max-w-3xl py-32 px-16 bg-white dark:bg-black">
        <LocaleProvider>
          <CurrentLocale />
        </LocaleProvider>

        <CommentWrapper postId={postId} initialComments={data} />
      </main>
    </div>
  );
}
