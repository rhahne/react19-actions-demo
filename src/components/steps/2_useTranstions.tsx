import { type FC, useState, useTransition } from "react";
import useSWR from "swr";
import { type Comment } from "../../model";
import { submitComment, API_URL, fetcher } from "../../api/utils";

const CommentSection: FC = () => {
  const { data: comments, mutate } = useSWR<Comment[]>(
    `${API_URL}/comments`,
    fetcher
  );

  const [value, setValue] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [pending, startTransition] = useTransition();

  const commentSubmitAction = async () => {
    setError(null);
    setSuccess(false);
    try {
      await submitComment(value);
      await mutate();
      setSuccess(true);
      setValue("");
    } catch (err: any) {
      setError(err.message ?? "Unknown error");
    } finally {
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    startTransition(commentSubmitAction);
  }

  return (
    <section className="p-6 space-y-4 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold">Comment Section after</h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 bg-white p-4 rounded-xl shadow"
      >
        <input
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Your Comment"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button
          type="submit"
          className="rounded-lg px-4 py-2 bg-slate-900 text-white disabled:opacity-50"
          disabled={pending}
        >
          Submit
        </button>
      </form>
      {pending ? (
        <p className="text-gray-600">⏳ Submitting...</p>
      ) : error ? (
        <p className="text-red-600">❌ {error}</p>
      ) : success ? (
        <p className="text-green-600">✅ Submitted successfully</p>
      ) : (
        <p className="text-gray-500">Submit your comment</p>
      )}

      <h4 className="font-semibold">Comments</h4>

      {comments &&
        Array.isArray(comments) &&
        comments.map((comment, idx) => (
          <p key={idx} className="text-blue-600">
            💬 {comment.message}
          </p>
        ))}
    </section>
  );
};

export default CommentSection;
