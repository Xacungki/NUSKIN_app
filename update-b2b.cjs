const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
`  const [searchQuery, setSearchQuery] = useState('');`,
`  const [searchQuery, setSearchQuery] = useState('');
  const [profile, setProfile] = useState({
    email: 'wellness_spa@gmail.com',
    phone: '0988 123 456',
    address: '123 Đ. Nguyễn Đình Chiểu, Phường 6, Quận 3, TP.HCM'
  });
  const performanceStatus = "Outstanding";`
);

code = code.replace(
`            <span className={\`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1 \${TIER_CONFIG[currentTier]?.bg} \${TIER_CONFIG[currentTier]?.color} \${TIER_CONFIG[currentTier]?.border}\`}>
              <Shield size={10} /> {currentTier} Partner
            </span>`,
`            <span className={\`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1 \${TIER_CONFIG[currentTier]?.bg} \${TIER_CONFIG[currentTier]?.color} \${TIER_CONFIG[currentTier]?.border}\`}>
              <Shield size={10} /> {currentTier} Partner - {performanceStatus}
            </span>`
);

code = code.replace(
`                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1"><Mail size={12}/> Email Công việc</label>
                    <div className="relative">
                      <input type="email" defaultValue="wellness_spa@gmail.com" className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"><Edit2 size={14}/></button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1"><Smartphone size={12}/> Số Điện thoại</label>
                    <div className="relative">
                      <input type="tel" defaultValue="0988 123 456" className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"><Edit2 size={14}/></button>
                    </div>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1"><MapPin size={12}/> Địa chỉ Vật lý (Physical Address)</label>
                    <div className="relative">
                      <input type="text" defaultValue="123 Đ. Nguyễn Đình Chiểu, Phường 6, Quận 3, TP.HCM" className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"><Edit2 size={14}/></button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-md">
                    Lưu Thay đổi
                  </button>
                </div>`,
`                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1"><Mail size={12}/> Email Công việc</label>
                    <div className="relative">
                      <input type="email" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"><Edit2 size={14}/></button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1"><Smartphone size={12}/> Số Điện thoại</label>
                    <div className="relative">
                      <input type="tel" value={profile.phone} onChange={e => setProfile({...profile, phone: e.target.value})} className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"><Edit2 size={14}/></button>
                    </div>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1"><MapPin size={12}/> Địa chỉ Vật lý (Physical Address)</label>
                    <div className="relative">
                      <input type="text" value={profile.address} onChange={e => setProfile({...profile, address: e.target.value})} className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"><Edit2 size={14}/></button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button onClick={() => toast.success('Đã lưu thay đổi!')} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-md">
                    Lưu Thay đổi
                  </button>
                </div>`
);

fs.writeFileSync('src/App.tsx', code);
