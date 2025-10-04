import { type FC, useActionState, useOptimistic } from "react";
import useSWR from "swr";
import { type Comment } from "../../model";
import { submitComment, API_URL, fetcher } from "../../api/utils";
import { useFormStatus } from "react-dom";

interface FormState {
  error: string | null;
  success: boolean;
}

const FormStatus: FC<FormState> = ({ error, success }) => {
  const { pending } = useFormStatus();
  return (
    <div>
      {pending ? (
        <p className="text-gray-600">⏳ Submitting...</p>
      ) : error ? (
        <p className="text-red-600">❌ {error}</p>
      ) : success ? (
        <p className="text-green-600">✅ Submitted successfully</p>
      ) : (
        <p className="text-gray-500">Submit your comment</p>
      )}
    </div>
  );
};

const CommentSection: FC = () => {
  const { data: comments, mutate } = useSWR<Comment[]>(
    `${API_URL}/comments`,
    fetcher
  );

  const [optimisticComments, addOptimisticComment] = useOptimistic<Comment[]>(
    comments ?? []
  );

  const commentSubmitAction = async (_: FormState, formData: FormData) => {
    try {
      const newComment = formData.get("comment") as string;

      addOptimisticComment((state) => [
        { message: newComment, optimistic: true },
        ...state,
      ]);

      await submitComment(newComment);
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
      <h2 className="text-2xl font-semibold">Comment Section afters</h2>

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
        <FormStatus error={state.error} success={state.success} />
      </form>

      <h4 className="font-semibold">Comments</h4>

      {optimisticComments &&
        Array.isArray(optimisticComments) &&
        optimisticComments.map((comment, idx) => (
          <p
            key={idx}
            className={comment.optimistic ? "text-gray-400" : "text-blue-600"}
          >
            💬 {comment.message} {comment.optimistic && "(optimistic)"}
          </p>
        ))}
    </section>
  );
};

export default CommentSection;
