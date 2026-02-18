import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Loader2, Bot, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { useLanguage } from '../context/LanguageContext';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const { t, isRTL } = useLanguage();

  useEffect(() => {
    // Load session from localStorage
    const savedSession = localStorage.getItem('sara-chat-session');
    if (savedSession) {
      setSessionId(savedSession);
      loadChatHistory(savedSession);
    }
  }, []);

  useEffect(() => {
    // Scroll to bottom when messages change
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    // Focus input when chat opens
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const loadChatHistory = async (sid) => {
    try {
      const response = await axios.get(`${API}/chat/history/${sid}`);
      if (response.data && response.data.length > 0) {
        setMessages(response.data.map(msg => ({
          role: msg.role,
          content: msg.content
        })));
      } else {
        // Add welcome message for new sessions
        setMessages([{
          role: 'assistant',
          content: t('chatbot.welcome')
        }]);
      }
    } catch (error) {
      console.error('Failed to load chat history:', error);
      setMessages([{
        role: 'assistant',
        content: t('chatbot.welcome')
      }]);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (messages.length === 0) {
      setMessages([{
        role: 'assistant',
        content: t('chatbot.welcome')
      }]);
    }
  };

  const sendMessage = async (text) => {
    if (!text.trim() || isLoading) return;

    const userMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post(`${API}/chat`, {
        message: text,
        session_id: sessionId
      });

      const { response: aiResponse, session_id: newSessionId } = response.data;
      
      if (newSessionId && !sessionId) {
        setSessionId(newSessionId);
        localStorage.setItem('sara-chat-session', newSessionId);
      }

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: aiResponse
      }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (action) => {
    sendMessage(t(`chatbot.quickActions.${action}`));
  };

  const quickActions = [
    { key: 'recommend', label: t('chatbot.quickActions.recommend') },
    { key: 'compare', label: t('chatbot.quickActions.compare') },
    { key: 'meeting', label: t('chatbot.quickActions.meeting') },
    { key: 'hr', label: t('chatbot.quickActions.hr') },
  ];

  return (
    <>
      {/* Chat Launcher */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            onClick={handleOpen}
            className="chatbot-launcher w-14 h-14 rounded-full bg-sara-cyan hover:bg-sara-cyanHover text-white shadow-lg shadow-sara-cyan/30 flex items-center justify-center animate-pulse-glow"
            data-testid="chatbot-launcher"
          >
            <MessageCircle className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`fixed bottom-20 z-50 w-full max-w-md h-[550px] max-h-[70vh] flex flex-col bg-card rounded-2xl shadow-2xl border border-border overflow-hidden ${
              isRTL ? 'left-6' : 'right-6'
            }`}
            data-testid="chatbot-window"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border bg-sara-surface">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sara-cyan/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-sara-cyan" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{t('chatbot.title')}</h3>
                  <p className="text-xs text-muted-foreground">{t('chatbot.subtitle')}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                data-testid="chatbot-close"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Quick Actions (show only when no messages or first message) */}
            {messages.length <= 1 && (
              <div className="p-3 border-b border-border bg-muted/30">
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action) => (
                    <button
                      key={action.key}
                      onClick={() => handleQuickAction(action.key)}
                      className="text-xs px-3 py-1.5 rounded-full bg-sara-cyan/10 text-sara-cyan hover:bg-sara-cyan/20 transition-colors"
                      data-testid={`quick-action-${action.key}`}
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`flex items-start gap-2 max-w-[85%] ${
                        msg.role === 'user' ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          msg.role === 'user'
                            ? 'bg-sara-cyan text-white'
                            : 'bg-sara-surface text-sara-cyan'
                        }`}
                      >
                        {msg.role === 'user' ? (
                          <User className="w-4 h-4" />
                        ) : (
                          <Bot className="w-4 h-4" />
                        )}
                      </div>
                      <div
                        className={`p-3 rounded-2xl text-sm ${
                          msg.role === 'user'
                            ? 'bg-sara-cyan text-white rounded-tr-none'
                            : 'bg-muted text-foreground rounded-tl-none'
                        }`}
                        data-testid={`chat-message-${msg.role}`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-2 p-3 rounded-2xl bg-muted rounded-tl-none">
                      <Loader2 className="w-4 h-4 animate-spin text-sara-cyan" />
                      <span className="text-sm text-muted-foreground">Thinking...</span>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t border-border bg-card">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex gap-2"
              >
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t('chatbot.placeholder')}
                  className="flex-1 bg-muted border-0"
                  disabled={isLoading}
                  data-testid="chatbot-input"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!input.trim() || isLoading}
                  className="bg-sara-cyan hover:bg-sara-cyanHover"
                  data-testid="chatbot-send"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatbotWidget;
