const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
/                   <td className="px-4 py-3">\n                     <div className="font-bold text-slate-800">{lead\.name}<\/div>\n                     <div className="text-\[10px\] font-mono text-slate-500 mt-0\.5 group-hover:text-blue-500 transition-colors">{lead\.phone}<\/div>\n                   <\/td>\n                   <td className="px-4 py-3 font-mono text-xs">{lead\.tdee} kcal<\/td>\n                   <td className="px-4 py-3">\n                      <span className={`px-2 py-1 rounded-md text-\[10px\] font-bold \\\${\n                        lead\.status === 'Hot' \? 'bg-red-50 text-red-600 border border-red-100' :\n                        lead\.status === 'Warm' \? 'bg-amber-50 text-amber-600 border border-amber-100' :\n                        'bg-slate-100 text-slate-600 border border-slate-200'\n                      }`}>{lead\.status === 'Hot' \? '🔥 Hot' : lead\.status === 'Warm' \? '⚡ Warm' : '❄️ Cold'}<\/span>\n                   <\/td>\n                   <td className="px-4 py-3 text-right text-\[10px\] text-slate-400">{lead\.timeStr}<\/td>/g,
`                   {visibleCols.namePhone && (
                   <td className="px-4 py-3">
                     <div className="font-bold text-slate-800">{lead.name}</div>
                     <div className="text-[10px] font-mono text-slate-500 mt-0.5 group-hover:text-blue-500 transition-colors">{lead.phone}</div>
                   </td>
                   )}
                   {visibleCols.tdee && <td className="px-4 py-3 font-mono text-xs">{lead.tdee} kcal</td>}
                   {visibleCols.leadSource && <td className="px-4 py-3 text-xs text-slate-600">{lead.leadSource}</td>}
                   {visibleCols.status && (
                   <td className="px-4 py-3">
                      <span className={\`px-2 py-1 rounded-md text-[10px] font-bold \${
                        lead.status === 'Hot' ? 'bg-red-50 text-red-600 border border-red-100' :
                        lead.status === 'Warm' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                        'bg-slate-100 text-slate-600 border border-slate-200'
                      }\`}>{lead.status === 'Hot' ? '🔥 Hot' : lead.status === 'Warm' ? '⚡ Warm' : '❄️ Cold'}</span>
                   </td>
                   )}
                   {visibleCols.timeStr && <td className="px-4 py-3 text-right text-[10px] text-slate-400">{lead.timeStr}</td>}`
);

fs.writeFileSync('src/App.tsx', code);
