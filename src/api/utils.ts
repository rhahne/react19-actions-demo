export const API_URL = "http://localhost:3000";
export const fetcher = async (url: string) => {
  const res = await fetch(url);
  const data = await res.json();
  return Array.isArray(data) ? data.reverse() : data;
};

export const submitComment = async (message: string) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  if (!message.trim()) throw new Error("Comment is empty");
  if (message === "error") throw new Error("Simulated error");
  await fetch(`${API_URL}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
};
