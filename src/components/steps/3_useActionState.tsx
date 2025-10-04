import { type FC, useActionState } from "react";
import useSWR from "swr";
import { type Comment } from "../../model";
import { submitComment, API_URL, fetcher } from "../../api/utils";

interface FormState {
  error: string | null;
  success: boolean;
}

const CommentSection: FC = () => {
  const { data: comments, mutate } = useSWR<Comment[]>(
    `${API_URL}/comments`,
    fetcher
  );

  const commentSubmitAction = async (_: FormState, formData: FormData) => {
    try {
      await submitComment(formData.get("comment") as string);
      await mutate();
      return {
        success: true,
        error: null,
      };
    } catch (err: any) {
      return {
        success: false,
        error: err.message ?? "Unknown error",
      };
    }
  };

  const [state, action, pending] = useActionState(commentSubmitAction, {
    error: null,
    success: false,
  });

  return (
    <section className="p-6 space-y-4 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold">Comment Section after</h2>

      <form
        action={action}
        className="flex flex-col gap-3 bg-white p-4 rounded-xl shadow"
      >
        <input
          name="comment"
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Your Comment"
        />
        <button
          type="submit"
          className="rounded-lg px-4 py-2 bg-slate-900 text-white disabled:opacity-50"
          disabled={pending}
        >
          Submit
        </button>
        {pending ? (
          <p className="text-gray-600">⏳ Submitting...</p>
        ) : state.error ? (
          <p className="text-red-600">❌ {state.error}</p>
        ) : state.success ? (
          <p className="text-green-600">✅ Submitted successfully</p>
        ) : (
          <p className="text-gray-500">Submit your comment</p>
        )}
      </form>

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
