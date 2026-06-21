export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 py-2">
      <span className="w-2 h-2 rounded-full bg-ai-400 animate-bounce [animation-delay:0ms]" />
      <span className="w-2 h-2 rounded-full bg-ai-400 animate-bounce [animation-delay:150ms]" />
      <span className="w-2 h-2 rounded-full bg-ai-400 animate-bounce [animation-delay:300ms]" />
    </div>
  );
}
