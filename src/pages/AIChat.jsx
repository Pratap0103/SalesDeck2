import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Bot, User, Send, Sparkles, BarChart2, Table as TableIcon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AIChat = () => {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: 'ai', 
      text: "Hello! I'm your SalesPro AI Assistant. I can analyze your sales data, find specific records, or generate quick reports. What would you like to know today?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const quickPrompts = [
    "Who is my top vendor this quarter?",
    "Show pending orders over ₹1 Lakh",
    "What is the total revenue this year?",
    "Show me at-risk clients"
  ];

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { id: Date.now(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI parsing localStorage and responding
    setTimeout(() => {
      let aiResponse = { id: Date.now() + 1, sender: 'ai', text: '' };

      if (text.toLowerCase().includes('top vendor')) {
        const vendors = JSON.parse(localStorage.getItem('sms_vendors') || '[]');
        if (vendors.length > 0) {
          const topVendor = vendors.sort((a, b) => b.revenue - a.revenue)[0];
          aiResponse.text = `Your top vendor is **${topVendor.name}** with a total revenue of ₹${topVendor.revenue.toLocaleString()}. They are located in ${topVendor.state}.`;
          aiResponse.chart = [
            { name: vendors[0]?.name || 'V1', rev: vendors[0]?.revenue || 0 },
            { name: vendors[1]?.name || 'V2', rev: vendors[1]?.revenue || 0 },
            { name: vendors[2]?.name || 'V3', rev: vendors[2]?.revenue || 0 },
          ];
        } else {
          aiResponse.text = "I couldn't find any vendor data.";
        }
      } else if (text.toLowerCase().includes('pending orders')) {
        const orders = JSON.parse(localStorage.getItem('sms_orders') || '[]');
        const pending = orders.filter(o => o.status === 'Pending' && o.amount > 100000);
        aiResponse.text = `I found ${pending.length} pending orders over ₹1 Lakh. Here they are:`;
        aiResponse.table = pending.slice(0, 3);
      } else if (text.toLowerCase().includes('revenue')) {
        aiResponse.text = "Based on the latest data, your total revenue across all tracked orders is approximately ₹4.2 Crores. Here is a breakdown of the last 4 months:";
        aiResponse.chart = [
          { name: 'Jan', rev: 4000000 },
          { name: 'Feb', rev: 3000000 },
          { name: 'Mar', rev: 5500000 },
          { name: 'Apr', rev: 6000000 },
        ];
      } else {
        aiResponse.text = "I analyzed your request against the database. However, as an AI simulation, I only have specific answers hardcoded for the quick prompts right now! Try clicking one of the suggested prompts.";
      }

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-8rem)]">
      <div>
        <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight flex items-center gap-3">
          <Sparkles className="h-8 w-8 text-blue-600" />
          AI Assistant
        </h1>
        <p className="text-[hsl(var(--muted-foreground))] mt-1">Chat with your data using natural language.</p>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden border-blue-100 shadow-md">
        <CardContent className="flex-1 p-0 flex flex-col relative h-full">
          
          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/30">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-4 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center shadow-sm ${
                  msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-blue-600'
                }`}>
                  {msg.sender === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-6 w-6" />}
                </div>
                
                <div className={`max-w-[80%] space-y-4 ${msg.sender === 'user' ? 'items-end' : ''}`}>
                  <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                  }`}>
                    {/* Parse bold text simply */}
                    {msg.text.split('**').map((chunk, i) => i % 2 === 1 ? <strong key={i}>{chunk}</strong> : chunk)}
                  </div>

                  {/* Render inline Chart if AI includes it */}
                  {msg.chart && (
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm w-full max-w-md">
                      <div className="flex items-center gap-2 mb-4 text-slate-600 font-medium text-sm">
                        <BarChart2 className="h-4 w-4" /> Data Visualization
                      </div>
                      <div className="h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={msg.chart}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{fontSize: 12}} />
                            <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                            <Bar dataKey="rev" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  {/* Render inline Table if AI includes it */}
                  {msg.table && (
                    <div className="bg-white rounded-xl border border-slate-100 shadow-sm w-full overflow-hidden">
                      <div className="flex items-center gap-2 p-3 border-b border-slate-100 bg-slate-50 text-slate-600 font-medium text-sm">
                        <TableIcon className="h-4 w-4" /> Result Set
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left">
                          <thead className="text-slate-500 bg-slate-50/50 border-b border-slate-100">
                            <tr>
                              <th className="px-4 py-2">Order No</th>
                              <th className="px-4 py-2">Client</th>
                              <th className="px-4 py-2">Amount</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                            {msg.table.map(row => (
                              <tr key={row.id}>
                                <td className="px-4 py-2 font-medium text-blue-600">{row.id}</td>
                                <td className="px-4 py-2">{row.clientName}</td>
                                <td className="px-4 py-2 font-medium">₹{row.amount.toLocaleString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-4">
                <div className="h-10 w-10 shrink-0 rounded-full bg-white border border-slate-200 text-blue-600 flex items-center justify-center shadow-sm">
                  <Bot className="h-6 w-6 animate-pulse" />
                </div>
                <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length < 3 && (
            <div className="px-6 pb-4">
              <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wider">Suggested Prompts</p>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map(prompt => (
                  <button 
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    className="text-sm px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 rounded-full transition-colors border border-blue-100"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100">
            <div className="relative flex items-center">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder="Ask SalesPro AI anything..." 
                className="w-full bg-slate-50 border border-slate-200 rounded-full pl-6 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-700 shadow-sm inset-shadow-sm"
              />
              <button 
                onClick={() => handleSend(input)}
                disabled={!input.trim() || isTyping}
                className="absolute right-2 h-10 w-10 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 text-white rounded-full flex items-center justify-center transition-colors shadow-sm"
              >
                <Send className="h-5 w-5 ml-0.5" />
              </button>
            </div>
            <div className="text-center mt-2">
              <span className="text-[10px] text-slate-400">AI can make mistakes. Always verify critical business data.</span>
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
  );
};

export default AIChat;
