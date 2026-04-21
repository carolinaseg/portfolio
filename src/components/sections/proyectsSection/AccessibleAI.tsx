import { useState } from "react";
import Button from "../../ui/Button";
import { useNavigation } from "../../../hooks/useNavigate";

type Message = {
  role: "user" | "ai";
  content: string;
};

const AccessibleAI = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const { goTo } = useNavigation();

  const send = () => {
    if (!input) return;

    const user = { role: "user" as const, content: input };

    setMessages((prev) => [...prev, user]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content:
            "This response is designed to be clear, structured and accessible.",
        },
      ]);
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 flex flex-col h-[80vh]">

      {/* HEADER */}
      <h1 className="text-2xl font-semibold mb-4">
        Accessible AI Assistant
      </h1>

      {/* CHAT */}
      <div className="flex-1 overflow-y-auto space-y-4">

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex gap-3 ${
              m.role === "user" ? "justify-end" : ""
            }`}
          >
            {m.role === "ai" && (
              <div className="w-8 h-8 rounded-full bg-pink" />
            )}

            <div
              className={`p-4 rounded-xl max-w-[75%] ${
                m.role === "user"
                  ? "bg-pink text-black"
                  : "bg-white/5 border border-white/10"
              }`}
            >
              {m.content}

              {m.role === "ai" && (
                <div className="mt-2 text-xs text-white/40 flex gap-3">
                  <button>Copy</button>
                  <button>Regenerate</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10"
        />

        <button
          onClick={send}
          className="px-4 py-2 bg-pink text-black rounded-xl"
        >
          Send
        </button>
      </div>

      {/* BACK BUTTON */}
      <div className="mt-6">
          <Button 
            onClick={() => goTo("/")}
            aria-label="Go back"
            className="p-2 text-white/60 hover:text-pink transition"
          >
              Back to Home
          </Button>
      </div>
           
    </div>
  );
}

export default AccessibleAI;