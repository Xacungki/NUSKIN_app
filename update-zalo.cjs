const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /const SupportChat = \(\) => \{[\s\S]*?(?=const OnboardingFlow)/;

const newChat = `const ZaloSupportWidget = () => {
  const [messages, setMessages] = useState([
    { id: '1', role: 'support', text: "Kính chào Quý Đối tác! Zalo OA Hỗ trợ Đối tác B2B Nu Skin xin nghe. Quý khách cần hỗ trợ gì về chiến dịch giới thiệu hoặc thứ hạng hôm nay?", time: '09:00 AM' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMsg = { id: Date.now().toString(), role: 'user', text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    // Mô phỏng phản hồi
    setTimeout(() => {
      let response = "Dạ Zalo OA Nu Skin sẽ kiểm tra thông tin đó. Quý khách có muốn nhận slide tư vấn Platinum mới nhất qua Zalo không ạ?";
      if (input.toLowerCase().includes('hoa hồng')) response = "Dạ, hệ thống ghi nhận Hạng Gold hiện tại của Quý khách đang có mức hoa hồng 15%. Chỉ cần thêm 50M doanh số nữa để đạt Platinum (20%) ạ!";
      if (input.toLowerCase().includes('hạng')) response = "Dạ, tài khoản của Quý đối tác đang trong lộ trình nâng cấp từ Gold lên Platinum vào cuối tháng này based trên tốc độ hiện tại ạ.";
      
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        role: 'support', 
        text: response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="bg-[#e5efff] rounded-2xl border border-[#0068FF]/20 shadow-lg flex flex-col h-[500px] overflow-hidden font-sans">
      {/* Zalo Header */}
      <div className="px-4 py-3 bg-[#0068FF] flex items-center justify-between text-white shadow-md z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden border border-white">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Zalo_Icon.svg/200px-Zalo_Icon.svg.png" className="w-6 h-6 object-cover" alt="Zalo" />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
          </div>
          <div>
            <div className="text-sm font-bold">Nu Skin B2B Support</div>
            <div className="text-[10px] text-white/80 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
              Vừa mới truy cập
            </div>
          </div>
        </div>
        <button className="text-white/80 hover:text-white transition-colors"><RefreshCw size={16} /></button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#f4f5f7]">
        <div className="text-center text-[10px] font-medium text-[#7a8188] my-2">Zalo Official Account • Hôm nay</div>
        <AnimatePresence>
          {messages.map((q) => (
            <motion.div 
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={\`flex \${q.role === 'user' ? 'justify-end' : 'justify-start'}\`}
            >
              <div className={\`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm \${
                q.role === 'user' 
                  ? 'bg-[#e5efff] text-slate-800 border border-[#0068ff]/10 rounded-tr-sm' 
                  : 'bg-white border border-slate-200 text-slate-800 shadow-sm rounded-tl-sm'
              }\`}>
                <div className="leading-relaxed whitespace-pre-wrap">{q.text}</div>
                <div className={\`text-[10px] mt-1.5 \${q.role === 'user' ? 'text-indigo-400/80' : 'text-slate-400'} flex items-center gap-1\`}>
                  {q.time}
                  {q.role === 'user' && <Check size={10} />}
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex gap-1 items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#0068FF]/50 animate-bounce" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#0068FF]/50 animate-bounce delay-100" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#0068FF]/50 animate-bounce delay-200" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Zalo Input Area */}
      <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
        <button className="p-2 text-slate-400 hover:text-[#0068FF] rounded-full hover:bg-slate-50 transition-colors">
          <ImagePlus size={20} className="stroke-[1.5]" />
        </button>
        <div className="flex-1 relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Nhập tin nhắn..."
            className="w-full pl-4 pr-10 py-2.5 bg-[#f4f5f7] border border-transparent rounded-full text-sm outline-none focus:border-[#0068FF]/30 transition-all font-medium text-slate-700 placeholder:text-slate-400"
          />
        </div>
        <button 
          onClick={handleSend}
          disabled={!input.trim()}
          className="p-2 text-[#0068FF] disabled:text-[#0068FF]/30 hover:bg-[#0068FF]/5 rounded-full transition-colors"
        >
          <Send size={20} className="stroke-[1.5]" />
        </button>
      </div>
    </div>
  );
};

`;

code = code.replace(regex, newChat);
code = code.replace(/<SupportChat \/>/g, '<ZaloSupportWidget />');
fs.writeFileSync('src/App.tsx', code);
