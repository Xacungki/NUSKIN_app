const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const newModules = `
  const renderModule14 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button 
          onClick={() => setActiveModule(null)}
          className="p-2.5 bg-white border border-slate-200 hover:border-emerald-500 hover:text-emerald-600 transition-colors rounded-xl shadow-sm"
        >
          <Home size={18} />
        </button>
        <h2 className="text-xl text-emerald-700 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 14: Đặt lịch & Booking Calendar
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden min-h-[400px]">
          <div className="absolute top-0 right-0 p-4 opacity-5"><Calendar size={100} /></div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Lịch hẹn TDEE / Tư vấn</h3>
          <p className="text-sm text-slate-600 mb-6 w-3/4">Hiển thị lịch làm việc của Spa hoặc Đối tác, đồng bộ 2 chiều với Google Calendar. Khách nhận ZNS nhắc nhở trước 2h.</p>
          
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col gap-3">
             <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">14:00</div>
                   <div>
                     <div className="text-xs font-bold text-slate-800">Tư vấn BMR - Khách Ngọc Anh</div>
                     <div className="text-[10px] text-slate-500">Zalo Meeting • SĐT: 094xxx</div>
                   </div>
                </div>
                <div className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">Sắp diễn ra</div>
             </div>
             
             <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-100 shadow-sm opacity-60">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold">16:30</div>
                   <div>
                     <div className="text-xs font-bold text-slate-800">Đo inBody tại Spa</div>
                     <div className="text-[10px] text-slate-500">Cơ sở Q1 • Khách Hoàng Nam</div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderModule15 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button 
          onClick={() => setActiveModule(null)}
          className="p-2.5 bg-white border border-slate-200 hover:border-amber-500 hover:text-amber-600 transition-colors rounded-xl shadow-sm"
        >
          <Home size={18} />
        </button>
        <h2 className="text-xl text-amber-700 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 15: Quản lý Kho & Đơn hàng (Fulfillment)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden min-h-[400px]">
          <div className="absolute top-0 right-0 p-4 opacity-5"><ShoppingCart size={100} /></div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Trạng thái Đơn hàng Khu vực</h3>
          <p className="text-sm text-slate-600 mb-6 w-3/4">Liên kết kho tổng Nu Skin, cập nhật điểm PV thẳng vào mã đối tác. Theo dõi trạng thái vận chuyển.</p>
          
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col gap-3">
             <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                   <Package className="text-amber-500" size={24} />
                   <div>
                     <div className="text-xs font-bold text-slate-800">Bộ giải pháp TR90 System (Vanilla)</div>
                     <div className="text-[10px] text-slate-500">Đơn #VN-2024-9981 • +1000 PV</div>
                   </div>
                </div>
                <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Đang giao hàng</div>
             </div>
             
             <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                   <ShoppingCart className="text-indigo-500" size={24} />
                   <div>
                     <div className="text-xs font-bold text-slate-800">Đơn sỉ Spa - LifePak (x10)</div>
                     <div className="text-[10px] text-slate-500">Đơn #VN-2024-9982 • +500 PV</div>
                   </div>
                </div>
                <div className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded">Chờ thanh toán</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderModule16 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button 
          onClick={() => setActiveModule(null)}
          className="p-2.5 bg-white border border-slate-200 hover:border-teal-500 hover:text-teal-600 transition-colors rounded-xl shadow-sm"
        >
          <Home size={18} />
        </button>
        <h2 className="text-xl text-teal-700 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 16: AI B2C Assistant (Khách hàng)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden min-h-[400px]">
          <div className="absolute top-0 right-0 p-4 opacity-5"><Bot size={100} /></div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Bot Tư vấn TDEE Web Widget</h3>
          <p className="text-sm text-slate-600 mb-6 w-3/4">Chatbot tích hợp bằng iframe vào website của đối tác/Spa. Tự động thu thập thông tin và đẩy về CRM.</p>
          
          <div className="bg-[#f4f5f7] border border-slate-200 rounded-xl flex flex-col h-[200px] shadow-inner relative overflow-hidden">
             <div className="bg-teal-600 text-white p-2 text-[10px] font-bold flex justify-between">
                <span>Tuvan.AI - Chuyên gia Sức khỏe</span>
             </div>
             <div className="p-3 space-y-2 text-[10px]">
                <div className="bg-white p-2 rounded-xl rounded-tl-sm w-3/4 shadow-sm text-slate-700">Chào bạn, để tính lượng Calo cần nạp mỗi ngày, bạn cho mình xin chiều cao và cân nặng nhé!</div>
                <div className="bg-teal-100 p-2 rounded-xl rounded-tr-sm w-3/4 shadow-sm text-slate-800 ml-auto text-right">Mình cao 1m62, nặng 65kg nha.</div>
                <div className="bg-white p-2 rounded-xl rounded-tl-sm w-3/4 shadow-sm text-slate-700 flex gap-1 items-center">
                  <div className="w-1 h-1 bg-teal-400 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-teal-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-1 h-1 bg-teal-400 rounded-full animate-bounce delay-200"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
`;

code = code.replace(
  /(\{\s*activeModule === 13 && renderModule13\(\)\s*\})/,
  `$1\n              {activeModule === 14 && renderModule14()}\n              {activeModule === 15 && renderModule15()}\n              {activeModule === 16 && renderModule16()}`
);

code = code.replace(
  /const renderModule13 = \(\) => \(/,
  `${newModules}\n  const renderModule13 = () => (`
);

fs.writeFileSync('src/App.tsx', code);
