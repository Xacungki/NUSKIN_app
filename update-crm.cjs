const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /<select className="text-xs py-1\.5 px-2 bg-white border border-slate-200 rounded-md outline-none focus:border-blue-500 cursor-pointer" value=\{sortBy\} onChange=\{e => setSortBy\(e\.target\.value\)\}>\n\s*<option value="timeDesc">Ngày tạo \(Gần nhất\)<\/option>\n\s*<option value="timeAsc">Ngày tạo \(Cũ nhất\)<\/option>\n\s*<option value="tdeeDesc">TDEE \(Cao nhất\)<\/option>\n\s*<option value="tdeeAsc">TDEE \(Thấp nhất\)<\/option>\n\s*<\/select>/;

let insertStr = `<select className="text-xs py-1.5 px-2 bg-white border border-slate-200 rounded-md outline-none focus:border-blue-500 cursor-pointer" value={sortBy} onChange={e => setSortBy(e.target.value)}>
             <option value="timeDesc">Ngày tạo (Gần nhất)</option>
             <option value="timeAsc">Ngày tạo (Cũ nhất)</option>
             <option value="tdeeDesc">TDEE (Cao nhất)</option>
             <option value="tdeeAsc">TDEE (Thấp nhất)</option>
           </select>
           <div className="relative">
               <button 
                 onClick={() => setShowColSettings(!showColSettings)}
                 className="flex items-center gap-1.5 px-2 py-1.5 bg-white border border-slate-200 rounded-md text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors"
               >
                 <Settings2 size={14} />
                 Cột
               </button>
               <AnimatePresence>
                 {showColSettings && (
                   <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, scale: 0.95 }}
                     className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-[60] overflow-hidden"
                   >
                     <div className="p-2 border-b border-slate-100 bg-slate-50 text-[10px] font-black uppercase text-slate-500 tracking-wider">Cột hiển thị</div>
                     <div className="p-2 flex flex-col gap-1">
                       {[
                         { id: 'namePhone', label: 'Tên / SĐT' },
                         { id: 'tdee', label: 'Chỉ số BMR' },
                         { id: 'leadSource', label: 'Lead Source' },
                         { id: 'status', label: 'Trạng thái' },
                         { id: 'timeStr', label: 'Cập nhật' }
                       ].map(col => (
                         <label key={col.id} className="flex items-center gap-2 px-2 py-1.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors group">
                           <input 
                              type="checkbox" 
                              checked={visibleCols[col.id as keyof typeof visibleCols]}
                              onChange={(e) => setVisibleCols({...visibleCols, [col.id]: e.target.checked})}
                              className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                           />
                           <span className="text-xs font-medium text-slate-700 group-hover:text-slate-900">{col.label}</span>
                         </label>
                       ))}
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
           </div>`;

code = code.replace(regex, insertStr);
fs.writeFileSync('src/App.tsx', code);
