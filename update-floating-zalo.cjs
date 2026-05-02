const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const floatingZalo = `const FloatingZaloChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [messages, setMessages] = useState([
    { id: '1', role: 'support', text: "Kính chào Quý Đối tác! Zalo OA Hỗ trợ Đối tác B2B Nu Skin xin nghe. Quý khách cần hỗ trợ gì hôm nay?", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMsg = { id: Date.now().toString(), role: 'user', text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let response = "Dạ Zalo OA Nu Skin sẽ kiểm tra thông tin đó ngay ạ.";
      if (input.toLowerCase().includes('hoa hồng')) response = "Dạ, hệ thống ghi nhận Hạng Gold hiện tại của Quý khách đang có mức hoa hồng 15%. Chị có muốn xem báo cáo chi tiết không?";
      if (input.toLowerCase().includes('hạng')) response = "Dạ, tài khoản của Quý đối tác đang trong lộ trình nâng cấp từ Gold lên Platinum vào cuối tháng này based trên tốc độ hiện tại ạ.";
      
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        role: 'support', 
        text: response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);
      setIsTyping(false);
      if (!isOpen) setHasUnread(true);
    }, 1500);
  };

  return (
    <div className="absolute bottom-6 right-6 z-[100] flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="mb-4 bg-[#e5efff] w-80 rounded-2xl border border-[#0068FF]/20 shadow-2xl flex flex-col h-[400px] overflow-hidden font-sans pointer-events-auto"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-[#0068FF] flex items-center justify-between text-white shadow-md z-10 cursor-pointer" onClick={() => setIsOpen(false)}>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center overflow-hidden border border-white">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Zalo_Icon.svg/200px-Zalo_Icon.svg.png" className="w-5 h-5 object-cover" alt="Zalo" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
                </div>
                <div>
                  <div className="text-xs font-bold">Nu Skin B2B Support</div>
                  <div className="text-[9px] text-white/80">Trả lời thường trong 5 phút</div>
                </div>
              </div>
              <button className="text-white hover:text-white/80 transition-colors"><ChevronRight className="rotate-90" size={16} /></button>
            </div>

            {/* Chat View */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-[#f4f5f7]">
              <div className="text-center text-[9px] font-medium text-[#7a8188] my-1">Zalo Official Account • Hôm nay</div>
              <AnimatePresence>
                {messages.map((q) => (
                  <motion.div key={q.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className={\`flex \${q.role === 'user' ? 'justify-end' : 'justify-start'}\`}>
                    <div className={\`max-w-[80%] rounded-xl px-3 py-2 text-[11px] leading-relaxed \${q.role === 'user' ? 'bg-[#e5efff] text-slate-800 border border-[#0068ff]/10 rounded-tr-sm' : 'bg-white border border-slate-200 text-slate-800 shadow-sm rounded-tl-sm'}\`}>
                      {q.text}
                      <div className={\`text-[8px] mt-1 text-right \${q.role === 'user' ? 'text-indigo-400/80' : 'text-slate-400'}\`}>{q.time}</div>
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                    <div className="bg-white border border-slate-200 rounded-xl rounded-tl-sm px-3 py-2 shadow-sm flex gap-1 items-center">
                      <div className="w-1 h-1 rounded-full bg-[#0068FF]/50 animate-bounce" />
                      <div className="w-1 h-1 rounded-full bg-[#0068FF]/50 animate-bounce delay-100" />
                      <div className="w-1 h-1 rounded-full bg-[#0068FF]/50 animate-bounce delay-200" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input View */}
            <div className="p-2 bg-white border-t border-slate-200 flex items-center gap-2">
              <div className="flex-1 relative">
                <input 
                  type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Nhập tin nhắn..." className="w-full px-3 py-1.5 bg-[#f4f5f7] border border-transparent rounded-full text-[11px] outline-none focus:border-[#0068FF]/30 transition-all text-slate-700"
                />
              </div>
              <button 
                onClick={handleSend} disabled={!input.trim()}
                className="p-1.5 text-[#0068FF] disabled:text-[#0068FF]/30 hover:bg-[#0068FF]/5 rounded-full transition-colors"
                title="Send"
              >
                <Send size={14} className="stroke-[1.5]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => { setIsOpen(!isOpen); setHasUnread(false); }}
        className="w-14 h-14 bg-[#0068FF] rounded-full shadow-lg shadow-[#0068FF]/30 flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all relative pointer-events-auto border-2 border-white"
        style={{ zIndex: 101 }}
      >
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Zalo_Icon.svg/200px-Zalo_Icon.svg.png" className="w-8 h-8 object-contain brightness-0 invert" alt="Zalo" />
        {hasUnread && !isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold">1</span>
        )}
      </button>
    </div>
  );
};
\n`;

code = code.replace(/const B2BPartnerPortalSimulator = \(\) => {/, floatingZalo + '\nconst B2BPartnerPortalSimulator = () => {');

// The return block ends like this:
//          )}
//        </AnimatePresence>
//        </div>
//      </main>
//    </div>
//  );

code = code.replace(
  /<\/main>\n\s*<\/div>\n\s*\);\n\s*\};\n/,
  `</main>\n        <FloatingZaloChatWidget />\n      </div>\n    );\n  };\n`
);

fs.writeFileSync('src/App.tsx', code);
