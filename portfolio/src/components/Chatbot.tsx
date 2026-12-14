import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";

type Message = {
  id: string;
  sender: "bot" | "user";
  text: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "bot",
      text: "Hi there! 👋 I'm Ahashan's assistant. You can ask me about his research, publications, experience, projects, education, or contact info!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), sender: "user", text: input.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Process rule-based response
    setTimeout(() => {
      const responseText = getResponse(userMessage.text.toLowerCase());
      const botMessage: Message = { id: Date.now().toString(), sender: "bot", text: responseText };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const getResponse = (text: string) => {
    if (text.match(/\b(hello|hi|hey)\b/)) {
      return "Hi there! 👋 I'm Ahashan's assistant. You can ask me about his research, publications, experience, projects, education, or contact info!";
    }
    if (text.match(/\b(orcid|semantic)\b/)) {
      return "ORCID: orcid.org/0009-0003-0962-5955. Semantic Scholar: semanticscholar.org/author/2302868981";
    }
    if (text.match(/\b(interest|interests|area|areas|topic|topics|focus)\b/)) {
      return "Ahashan's research interests are large language models, NLP and RAG, efficient and adaptive AI, reinforcement learning, and multimodal learning.";
    }
    if (text.match(/\b(experience|work|job)\b/)) {
      return "Ahashan is currently an AI & Software Engineer at As-Sunnah Foundation (May 2026 – Present). Previously he was an AI Project Co-ordinator at Qanun Limited (Feb–Apr 2026), an AI/ML Engineer at Ethics Advance Innovation Hub Ltd. (Feb 2025 – Jan 2026), and a Research Assistant at LUT University, Finland (Aug 2024 – Jan 2025).";
    }
    if (text.match(/\b(skills|technology|tech)\b/)) {
      return "Ahashan specializes in AI/ML: LLMs, NLP, RAG, PyTorch, TensorFlow, Transformers, LangChain, plus OCR and computer vision. Languages: Python, TypeScript, Java, C++. Frameworks: FastAPI, Django, React, React Native, Node.js. Also Docker, CI/CD, PostgreSQL, FAISS, and PgVector.";
    }
    if (text.match(/\b(project|projects|live|production)\b/)) {
      return "Ahashan has 4 live production products: Islamic GPT (gpt-dev.asf.sh) — an AI Islamic knowledge assistant with Qur'an & Hadith references, the ASF GPT Support Console (support-console.asf.sh) — the knowledge base console behind it, DoceanAI Cloud (doceanai.cloud) — an intelligent document processing/OCR platform, and an AI Medical LMS (ai-lms.eatlbd.com) serving 800+ students. Plus open-source builds like the Bangla PDF RAG System and DocLink on GitHub: github.com/mr-ahabib";
    }
    if (text.match(/\b(education|degree|university)\b/)) {
      return "Ahashan completed his B.Sc. in CSE from United International University with a CGPA of 3.62. He also studied at Govt. Azizul Haque College (HSC).";
    }
    if (text.match(/\b(publication|research|paper)\b/)) {
      return "Ahashan has 6 research papers on Google Scholar: RL-MR on budget-aware pretrained model ranking (IJCNLP-AACL 2026); two accepted papers that are on arXiv until the proceedings are out — EGAL (multi-agent research ideation, EACL) and Entropy-Gated Dynamic Rectification (object hallucination in vision-language models, WACV); and three IEEE papers — Brain Tumor Prediction with Swin Transformers (INDUSCON 2025), ADDomics multiomics fusion (TENSYMP 2025) and PyroVision wildfire detection (ICEEICT 2024). ReinKEdit is under review at Pattern Recognition. Full profile: scholar.google.com/citations?user=PSvun2MAAAAJ";
    }
    if (text.match(/\b(scholar|citation|citations)\b/)) {
      return "Ahashan's work has 7 citations on Google Scholar (Dec 2026). Profile: scholar.google.com/citations?user=PSvun2MAAAAJ";
    }
    if (text.match(/\b(achievement|award|champion)\b/)) {
      return "Ahashan is a Kaggle Champion (UIU 2024), Software Lab Project Show Champion (UIU 2024), IEEE TENSYMP 2025 Reviewer, and received the Bangladesh Scouts Award from the Prime Minister (2012).";
    }
    if (text.match(/\b(contact|email|phone)\b/)) {
      return "You can reach Ahashan at mr.ahashan261@gmail.com or +8801709-180782. He's based in Dhaka, Bangladesh.";
    }
    if (text.match(/\b(linkedin)\b/)) {
      return "Connect with Ahashan on LinkedIn: linkedin.com/in/md-ahashan-habib-9a81212a5";
    }
    if (text.match(/\b(github)\b/)) {
      return "Check out Ahashan's projects on GitHub: github.com/mr-ahabib";
    }
    
    return "I'm not sure about that. Try asking about Ahashan's research, publications, experience, projects, education, or contact info!";
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 flex h-[500px] max-h-[60vh] w-[350px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xl shadow-slate-900/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-secondary px-4 py-3">
              <div className="text-sm font-semibold text-foreground">Ask about Ahashan</div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex flex-grow flex-col gap-4 overflow-y-auto bg-background p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 max-w-[85%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                >
                  <div
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                      msg.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-card text-primary"
                    }`}
                  >
                    {msg.sender === "user" ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div
                    className={`rounded-2xl p-3 text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "rounded-tr-none bg-primary text-primary-foreground"
                        : "rounded-tl-none border border-border bg-card text-foreground"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="mr-auto flex max-w-[85%] gap-2">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border bg-card text-primary">
                    <Bot size={16} />
                  </div>
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-none border border-border bg-card p-4">
                    <motion.div className="h-2 w-2 rounded-full bg-primary/50" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                    <motion.div className="h-2 w-2 rounded-full bg-primary/70" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                    <motion.div className="h-2 w-2 rounded-full bg-primary" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="flex gap-2 border-t border-border bg-card p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about research, papers…"
                className="flex-grow rounded-md border border-input bg-card px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
              >
                <Send size={17} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close assistant" : "Open assistant"}
        className="fixed bottom-6 right-6 z-50 grid h-13 w-13 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-slate-900/20"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </>
  );
}