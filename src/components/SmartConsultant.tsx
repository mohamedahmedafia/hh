import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { MessageSquare, Send, Sparkles, User, HelpCircle, RefreshCw, X, AlertTriangle } from "lucide-react";

interface SmartConsultantProps {
  onClose?: () => void;
  floating?: boolean;
}

export const SmartConsultant: React.FC<SmartConsultantProps> = ({ onClose, floating = false }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "يا هلا بيك يا فندم! نورت صالة مبيعات معرض النخبة الرقمية. ☕️ تشرب شاي إيه الأول؟ \n\nمعاك البشمهندس أحمد مستشار الأجهزة هنا بالمعرض. قولّي بتدور على أجهزة لفرش عرايس؟ ولا عايز تقارن ثلاجة أو تكييف يوفر معاك في فاتورة النور؟ عينيا ليك في أي نصيحة أمينة!",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "🤵 نصائح لتجهيز شقة العريس بالكامل",
    "❄️ أفضل تكييف موفر وميشتكيش من الصيف",
    "🧺 غسالة إل جي 9k ولا توشيبا 11k؟",
    "💡 يعني إيه إنفيرتر وهل يستحق فرق السعر؟",
  ];

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      // Map message framework formats
      const mappedHistory = messages.map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          history: mappedHistory,
        }),
      });

      if (!res.ok) {
        throw new Error("API call failed");
      }

      const data = await res.json();

      const botMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: "bot",
        text: data.reply,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      // Friendly fallback alert in interface
      const botMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: "bot",
        text: "يا فندم حصل هزة بسيطة في شبكة المبيعات عندي. بس على كلامنا، سامسونج وإل جي إنفيرتر هما ملوك السوق دلوقتي لتوفير الكهرباء، وتوشيبا ملوش حصر في الدعم وضمان العربي. اسألني أي سؤال محدد تاني وعينيا ليك!",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage(inputText);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "welcome-" + Date.now(),
        sender: "bot",
        text: "أهلاً بيك من جديد يا فندم! رجعنا بصَفحة جديدة. قولي حابب تسأل عن إيه تاني؟ ميكروويفات، ثلاجات، مكيفات؟ أنا معاك خطوة بخطوة للوصول لأفضل جودة بأذكى سعر.",
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <div
      className={`bg-white border rounded-2xl shadow-xl overflow-hidden flex flex-col ${
        floating ? "h-[500px] w-[360px] md:w-[400px]" : "h-full min-h-[500px]"
      }`}
      style={{ direction: "rtl" }}
    >
      {/* Consultant Header */}
      <div className="bg-slate-900 p-4 border-b border-slate-800 flex items-center justify-between text-white shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center font-bold text-slate-950 shadow-sm border-2 border-white/20">
              أ
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900" />
          </div>
          <div>
            <div className="font-bold text-sm flex items-center gap-1.5 leading-none">
              البشمهندس أحمد (مستشار الأجهزة) <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            </div>
            <span className="text-[10px] text-zinc-400 font-medium">مستشار مبيعات النخبة - يتحدث العربية</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={handleResetChat}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-zinc-400 hover:text-white transition-all cursor-pointer"
            title="تحديث المحادثة"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-zinc-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Messages Viewport */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-3.5 flex flex-col min-h-0">
        {messages.map((msg) => {
          const isBot = msg.sender === "bot";
          return (
            <div
              key={msg.id}
              className={`flex gap-2.5 max-w-[85%] ${isBot ? "self-start" : "self-end flex-row-reverse"}`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-xs ${
                  isBot ? "bg-amber-100 text-amber-800" : "bg-slate-900 text-white"
                }`}
              >
                {isBot ? "أ" : <User className="w-3.5 h-3.5" />}
              </div>

              <div
                className={`rounded-2xl px-4 py-3 text-xs leading-relaxed whitespace-pre-wrap shadow-xs ${
                  isBot
                    ? "bg-white text-slate-800 border border-slate-100 rounded-tr-none"
                    : "bg-slate-900 text-white rounded-tl-none font-medium"
                }`}
              >
                {msg.text}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-2.5 max-w-[85%] self-start animate-pulse">
            <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold shrink-0">
              أ
            </div>
            <div className="bg-white border border-slate-150 rounded-2xl rounded-tr-none px-4 py-3 shadow-xs text-xs text-slate-400 flex items-center gap-1.5">
              <span>البشمهندس أحمد يكتب الآن</span>
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce delay-0" />
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce delay-150" />
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce delay-300" />
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Panel */}
      <div className="p-3 bg-white border-t border-slate-100 space-y-1 rounded-t-xl shrink-0 overflow-x-auto whitespace-nowrap">
        <div className="text-[10px] text-slate-400 font-bold mb-1 px-1 flex items-center gap-1">
          <HelpCircle className="w-3 h-3 text-slate-400" /> أسئلة سريعة شائعة:
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="cursor-pointer inline-block bg-slate-50 border border-zinc-200/80 hover:border-amber-400 hover:bg-amber-50/50 text-[11px] text-slate-600 hover:text-slate-950 font-semibold px-3 py-1.5 rounded-full transition-all text-right shrink-0 outline-hidden"
              id={`quick-prompt-${i}`}
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input controls */}
      <div className="bg-slate-50 p-3 border-t border-slate-100 flex gap-2 items-center shrink-0">
        <input
          type="text"
          placeholder="اسأل مستشار المعرض أي سؤال فني أو مالي..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyPress}
          disabled={isLoading}
          className="w-full bg-white border border-slate-250 rounded-xl px-4 py-3 text-xs text-right outline-hidden focus:border-amber-500 focus:ring-1 focus:ring-amber-500 duration-200 font-medium"
          id="chat-input-text"
        />
        <button
          onClick={() => handleSendMessage(inputText)}
          disabled={isLoading || !inputText.trim()}
          className={`cursor-pointer p-3 rounded-xl transition-all shadow-sm flex items-center justify-center outline-hidden ${
            isLoading || !inputText.trim()
              ? "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-100"
              : "bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950"
          }`}
          id="btn-chat-send"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
