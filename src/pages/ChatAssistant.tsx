import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Book, Scale } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { demoChatHistory } from '../data/demoData';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadDemoConversation = () => {
    const demoMessages: Message[] = [
      {
        id: '1',
        type: 'user',
        content: 'Explain IPC 324',
        timestamp: new Date()
      },
      {
        id: '2',
        type: 'assistant',
        content: demoChatHistory[0].response,
        timestamp: new Date()
      }
    ];
    setMessages(demoMessages);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const responses: Record<string, string> = {
        '307': 'IPC Section 307 deals with "Attempt to Murder". Key points:\n\n1. The accused must have done an act with the intention or knowledge that it would cause death\n2. If the act had caused death, it would constitute murder\n3. Punishment: Imprisonment up to 10 years and fine. If hurt is caused, life imprisonment is possible.\n\nEssential ingredients:\n- Intention or knowledge to cause death\n- Act done under circumstances that would constitute murder if death occurred\n- No death actually occurred (otherwise it becomes murder under IPC 302)',
        '420': 'IPC Section 420 pertains to "Cheating and dishonestly inducing delivery of property".\n\nKey Elements:\n1. Cheating (as defined in IPC 415)\n2. Dishonest inducement to deliver property or make/alter a valuable security\n\nPunishment: Imprisonment up to 7 years and fine\n\nCommon applications:\n- Financial frauds\n- Breach of trust in business dealings\n- Forgery for financial gain\n- False representation to obtain property',
        'difference': 'Key differences between IPC 323 and IPC 324:\n\nIPC 323 - Voluntarily causing hurt:\n- Simple hurt without dangerous weapons\n- Punishment: Up to 1 year imprisonment or fine up to ₹1000\n- Less severe offense\n\nIPC 324 - Voluntarily causing hurt by dangerous weapons:\n- Hurt caused using dangerous weapons or means\n- Includes firearms, knives, acid, poison, fire\n- Punishment: Up to 3 years imprisonment and fine\n- More severe due to weapon involvement\n\nThe presence of a dangerous weapon is the key distinguishing factor.',
        'default': 'I can help you with:\n\n1. Explaining IPC sections and their applications\n2. Providing legal precedents and case law\n3. Suggesting relevant sections for different offenses\n4. Clarifying legal terminology and procedures\n5. Comparing different legal provisions\n\nPlease ask me about specific IPC sections, legal concepts, or case scenarios!'
      };

      let responseText = responses.default;
      const lowerInput = input.toLowerCase();

      if (lowerInput.includes('307')) {
        responseText = responses['307'];
      } else if (lowerInput.includes('420')) {
        responseText = responses['420'];
      } else if (lowerInput.includes('difference') || lowerInput.includes('323') || lowerInput.includes('324')) {
        responseText = responses['difference'];
      } else if (lowerInput.includes('324')) {
        responseText = demoChatHistory[0].response;
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const suggestedQuestions = [
    'Explain IPC 307',
    'Difference between IPC 323 and 324',
    'What is IPC 420?',
    'Bail provisions in assault cases'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[calc(100vh-8rem)]">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-white mb-2">Legal AI Assistant</h1>
          <p className="text-gray-400">Ask questions about IPC sections, legal procedures, and case law</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 h-[calc(100%-5rem)]">
          <div className="lg:col-span-3 flex flex-col h-full">
            <GlassCard className="flex-1 flex flex-col p-6 overflow-hidden" neonAccent>
              {messages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6">
                    <Bot className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-3">Legal AI Assistant</h2>
                  <p className="text-gray-400 mb-8 text-center max-w-md">
                    Ask me anything about Indian Penal Code sections, legal procedures, case precedents, and more.
                  </p>
                  <Button onClick={loadDemoConversation} variant="outline">
                    Load Demo Conversation
                  </Button>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2">
                  {messages.map((message) => (
                    <MessageBubble key={message.id} message={message} />
                  ))}
                  {isTyping && (
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-4">
                        <div className="flex gap-2">
                          <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></div>
                          <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce delay-100"></div>
                          <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce delay-200"></div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}

              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about IPC sections, legal procedures..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20"
                />
                <Button onClick={sendMessage} disabled={!input.trim() || isTyping} icon={Send}>
                  Send
                </Button>
              </div>
            </GlassCard>
          </div>

          <div className="space-y-6 h-full overflow-y-auto">
            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                Suggested Questions
              </h2>
              <div className="space-y-2">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(question)}
                    className="w-full text-left p-3 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 hover:bg-white/10 hover:border-blue-400/50 transition-all"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Book className="w-5 h-5 text-purple-400" />
                Quick Reference
              </h2>
              <div className="space-y-3 text-sm">
                <QuickRefItem section="IPC 302" title="Murder" />
                <QuickRefItem section="IPC 307" title="Attempt to Murder" />
                <QuickRefItem section="IPC 323" title="Voluntarily Causing Hurt" />
                <QuickRefItem section="IPC 324" title="Hurt by Dangerous Weapons" />
                <QuickRefItem section="IPC 376" title="Rape" />
                <QuickRefItem section="IPC 379" title="Theft" />
                <QuickRefItem section="IPC 420" title="Cheating" />
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Scale className="w-5 h-5 text-cyan-400" />
                Capabilities
              </h2>
              <div className="space-y-2 text-sm text-gray-300">
                <CapabilityItem text="IPC section explanations" />
                <CapabilityItem text="Case law references" />
                <CapabilityItem text="Procedural guidance" />
                <CapabilityItem text="Legal terminology" />
                <CapabilityItem text="Comparative analysis" />
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.type === 'user';

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser ? 'bg-gradient-to-br from-blue-500 to-cyan-500' : 'bg-gradient-to-br from-purple-500 to-pink-500'
      }`}>
        {isUser ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
      </div>
      <div className={`flex-1 max-w-[80%] ${isUser ? 'flex justify-end' : ''}`}>
        <div className={`rounded-2xl p-4 ${
          isUser
            ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-400/30 rounded-tr-none'
            : 'bg-white/5 border border-white/10 rounded-tl-none'
        }`}>
          <p className="text-white whitespace-pre-wrap leading-relaxed">{message.content}</p>
          <p className="text-xs text-gray-500 mt-2">
            {message.timestamp.toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  );
}

function QuickRefItem({ section, title }: { section: string; title: string }) {
  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
      <p className="text-white font-medium">{section}</p>
      <p className="text-gray-400 text-xs">{title}</p>
    </div>
  );
}

function CapabilityItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
      <span>{text}</span>
    </div>
  );
}
