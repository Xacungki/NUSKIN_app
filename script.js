const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace general large headings (h1, h2, h3, h4) styles to include font-serif
content = content.replace(/className="text-2xl font-black/g, 'className="text-3xl font-serif font-bold');
content = content.replace(/className="text-2xl font-bold/g, 'className="text-3xl font-serif font-bold');
content = content.replace(/className="text-xl font-black/g, 'className="text-xl font-serif font-bold');
content = content.replace(/className="text-xl font-bold/g, 'className="text-xl font-serif font-bold');

// Replace standard sm or md shadows with shadow-luxury for cards and containers
content = content.replace(/shadow-sm/g, 'shadow-luxury');
content = content.replace(/shadow-md/g, 'shadow-luxury');
content = content.replace(/shadow-lg/g, 'shadow-[0_20px_50px_rgba(0,0,0,0.06)]'); // Soft luxury shadow

// Colors
content = content.replace(/bg-indigo-600/g, 'bg-gold-500');
content = content.replace(/text-indigo-600/g, 'text-gold-600');
content = content.replace(/bg-emerald-500/g, 'bg-gold-500');
content = content.replace(/text-emerald-500/g, 'text-gold-500');
content = content.replace(/text-emerald-600/g, 'text-gold-600');
content = content.replace(/bg-emerald-60/g, 'bg-gold-60');

// Replace dark big areas
content = content.replace(/bg-indigo-900/g, 'bg-white border border-slate-200');
content = content.replace(/bg-slate-900 text-white/g, 'bg-white text-slate-800 border-slate-200');

// Ensure standard grey backgrounds are slate-50
// Be careful with bg-slate-100 as it might be used for progress bars or inputs, but slate-50 is fine.
content = content.replace(/bg-slate-100/g, 'bg-slate-50');

fs.writeFileSync('src/App.tsx', content);
