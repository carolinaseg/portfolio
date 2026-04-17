import { useState } from "react";

type Message = {
  role: "user" | "ai";
  content: string;
};

const AccessibleAI = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const aiMessage: Message = {
        role: "ai",
        content: "This is a simulated AI response.",
      };

      setMessages((prev) => [...prev, aiMessage]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 flex flex-col h-[80vh]">

      {/* CHAT */}
      <div className="flex-1 overflow-y-auto space-y-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-4 rounded-xl max-w-[80%] ${
              m.role === "user"
                ? "bg-pink text-black ml-auto"
                : "bg-white/5 border border-white/10"
            }`}
          >
            {m.content}
          </div>
        ))}

        {loading && (
          <div className="text-white/40 text-sm">
            AI is typing...
          </div>
        )}
      </div>

      {/* INPUT */}
      <div className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          className="
            flex-1
            p-3
            rounded-xl
            bg-white/5
            border border-white/10
          "
        />

        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-pink text-black rounded-xl"
        >
          Send
        </button>
      </div>

    </div>
  );
}

export default AccessibleAI;