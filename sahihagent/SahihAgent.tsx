import React, { useState } from 'react';
import {
  ArrowLeft,
  Bot,
  Send,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Loader2,
  BookOpen
} from 'lucide-react';
import { AGENT_SCENARIOS, AgentScenario, matchScenario } from './agentEngine';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  thinkingSteps?: string[];
  scenario?: AgentScenario;
  isStreaming?: boolean;
}

export default function SahihAgent() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>('');
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const runEmulator = async (promptText: string) => {
    if (!promptText.trim() || isRunning) return;
    setIsRunning(true);
    setInput('');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: promptText.trim()
    };

    const botId = `a-${Date.now() + 1}`;
    const matched = matchScenario(promptText);

    setMessages((prev) => [
      ...prev,
      userMsg,
      {
        id: botId,
        role: 'assistant',
        content: '',
        thinkingSteps: [],
        isStreaming: true
      }
    ]);

    // Step 1: Stream simulated verification trace
    for (let i = 0; i < matched.thinkingSteps.length; i++) {
      await new Promise((r) => setTimeout(r, 420));
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botId
            ? { ...m, thinkingSteps: matched.thinkingSteps.slice(0, i + 1) }
            : m
        )
      );
    }

    // Step 2: Stream answer word-by-word
    const words = matched.answer.split(' ');
    for (let w = 0; w < words.length; w++) {
      await new Promise((r) => setTimeout(r, 45));
      const partial = words.slice(0, w + 1).join(' ');
      setMessages((prev) =>
        prev.map((m) => (m.id === botId ? { ...m, content: partial } : m))
      );
    }

    // Step 3: Attach verified citations & Arabic quote
    setMessages((prev) =>
      prev.map((m) =>
        m.id === botId ? { ...m, scenario: matched, isStreaming: false } : m
      )
    );

    setIsRunning(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="../"
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-emerald-400 border border-slate-800 px-2.5 py-1.5 rounded-lg"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Labs
            </a>
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-emerald-400" />
              <h1 className="font-bold text-lg tracking-tight">
                Sahih<span className="text-emerald-400">Agent</span>
              </h1>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Emulator Sandbox
              </span>
            </div>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-emerald-400">
            <ShieldCheck className="w-4 h-4" /> Zero-Hallucination Demo
          </span>
        </div>
      </header>

      {/* Chat Workspace */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 flex flex-col justify-between">
        {messages.length === 0 ? (
          <div className="my-auto text-center py-12">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-white">
              Citation-Grounded Hadith Reasoning Emulator
            </h2>
            <p className="text-sm text-slate-400 max-w-lg mx-auto mt-2 leading-relaxed">
              Test how SahihAgent traces narrator chains and verifies authentic sources before
              generating an answer. Pick a sample prompt below or type a topic.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              {AGENT_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => runEmulator(sc.prompt)}
                  className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/50 text-xs text-slate-300 hover:text-white transition-all"
                >
                  <span className="text-[10px] font-mono text-emerald-400 block mb-1">
                    SAMPLE QUERY
                  </span>
                  {sc.prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'user' ? (
                  <div className="max-w-lg px-4 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-medium text-sm">
                    {msg.content}
                  </div>
                ) : (
                  <div className="w-full max-w-2xl rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-4">
                    {/* Verification Steps */}
                    {msg.thinkingSteps && msg.thinkingSteps.length > 0 && (
                      <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800/80 space-y-1.5">
                        <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                          {msg.isStreaming ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          )}
                          <span>VERIFICATION TRACE</span>
                        </div>
                        {msg.thinkingSteps.map((step, idx) => (
                          <div key={idx} className="text-xs font-mono text-slate-400">
                            › {step}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Streamed Answer */}
                    {msg.content && (
                      <p className="text-sm text-slate-200 leading-relaxed">{msg.content}</p>
                    )}

                    {/* Verified Citations */}
                    {msg.scenario && (
                      <div className="pt-3 border-t border-slate-800 space-y-3">
                        <div
                          className="p-3 rounded-xl bg-slate-950 border border-slate-800/90 text-right"
                          dir="rtl"
                        >
                          <p className="text-base text-emerald-200 font-serif leading-loose">
                            {msg.scenario.arabicQuote}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {msg.scenario.citations.map((cit, i) => (
                            <div
                              key={i}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>
                                {cit.book} ({cit.number}) • {cit.grade}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Prompt Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runEmulator(input);
          }}
          className="sticky bottom-4 flex gap-2 bg-slate-900/95 p-2 rounded-2xl border border-slate-800 shadow-xl"
        >
          <input
            type="text"
            disabled={isRunning}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about intentions, anger, or seeking knowledge..."
            className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isRunning || !input.trim()}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" /> Ask
          </button>
        </form>
      </main>
    </div>
  );
}
