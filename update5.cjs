const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = "          {activeSection === 'support' && (";
const index = code.indexOf(targetStr);
if (index !== -1) {
    const insertStr = `          {activeSection === 'crm' && (
            <motion.div 
              key="crm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 flex flex-col h-[600px]"
            >
              <div>
                <h2 className="text-3xl font-serif font-black text-slate-800 tracking-tight">CRM Leads</h2>
                <p className="text-sm text-slate-500 font-medium">Bảng theo d\\u00f5i TDEE, Lead Source, và trạng thái khách hàng tiềm năng.</p>
              </div>
              <div className="flex-1 min-h-[400px]">
                <CRMDashboardSimulator />
              </div>
            </motion.div>
          )}

`;
    code = code.slice(0, index) + insertStr + code.slice(index);
    fs.writeFileSync('src/App.tsx', code);
    console.log("Success");
} else {
    console.log("Not found");
}
