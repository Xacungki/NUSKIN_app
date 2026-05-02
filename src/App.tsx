import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Code, Shield, MessageSquare, ArrowRight, Home, ChevronRight, Activity, Lock, CheckCircle2, Zap, Users, Play, Download, Search, RefreshCw, Send, Check, Filter, Share2, PenTool, LineChart as LineChartIcon, Wallet, Megaphone, BarChart3, PieChart, Smartphone, Globe, Mail, Link, Award, BookOpen, Headset, Star, Calendar, ClipboardCopy, Copy, Plus, Bell, Clock, QrCode, Settings2, User, ImagePlus, MapPin, Edit2, Camera, ShoppingCart, Package, Bot, Inbox, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area, Legend } from 'recharts';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const TIER_CONFIG = {
  'Platinum': { 
    color: 'text-indigo-700', 
    bg: 'bg-indigo-50', 
    border: 'border-indigo-200', 
    accent: 'bg-indigo-600',
    icon: <Zap size={10} />, 
    rate: '20%', 
    bonus: '+$5.0k', 
    threshold: 500,
    perks: ['Dịch vụ Hội nghị VIP', 'Đầu mối Ưu tiên', '20% Khối Velocity']
  },
  'Gold': { 
    color: 'text-amber-700', 
    bg: 'bg-amber-50', 
    border: 'border-amber-200', 
    accent: 'bg-amber-500',
    icon: <Award size={10} />, 
    rate: '15%', 
    bonus: '+$2.5k', 
    threshold: 250,
    perks: ['Tiêu điểm Khu vực', 'Thưởng Hàng quý', '15% Thưởng Chia sẻ']
  },
  'Silver': { 
    color: 'text-slate-700', 
    bg: 'bg-slate-50', 
    border: 'border-slate-200', 
    accent: 'bg-slate-500',
    icon: <Shield size={10} />, 
    rate: '10%', 
    bonus: '+$1.0k', 
    threshold: 100,
    perks: ['Truy cập Cổng Đào tạo', 'Hỗ trợ Chuyên dụng']
  },
  'Bronze': { 
    color: 'text-orange-800', 
    bg: 'bg-orange-50', 
    border: 'border-orange-200', 
    accent: 'bg-orange-500',
    icon: <Star size={10} />, 
    rate: '5%', 
    bonus: '$0', 
    threshold: 0,
    perks: ['CRM Đối tác Cơ bản']
  },
};

const TierBadge = ({ tier, size = 'sm' }: { tier: string, size?: 'sm' | 'md' }) => {
  const config = TIER_CONFIG[tier as keyof typeof TIER_CONFIG] || TIER_CONFIG['Bronze'];
  return (
    <div className={`flex items-center gap-1.5 shadow-sm px-2.5 py-1 rounded-full ${config.bg} ${config.border} border ${config.color} ${size === 'sm' ? 'text-[9px]' : 'text-[11px]'} font-black uppercase tracking-tight w-max inline-flex items-center ring-1 ring-white/50`}>
      <div className={`w-3.5 h-3.5 rounded-full ${config.accent} text-white flex items-center justify-center p-0 shadow-sm border border-white/20`}>
        {config.icon}
      </div>
      {tier}
    </div>
  );
};

const PartnerTierLegend = ({ variant = 'horizontal', onTierClick, activeTierFilter }: { variant?: 'horizontal' | 'vertical', onTierClick?: (tier: string | null) => void, activeTierFilter?: string | null }) => {
  return (
    <div className={`${variant === 'horizontal' ? 'flex flex-wrap gap-4' : 'flex flex-col gap-3'} bg-white border border-slate-200 p-4 rounded-xl shadow-sm relative`}>
       {activeTierFilter && onTierClick && (
         <button 
           onClick={() => onTierClick(null)}
           className="absolute -top-2 -right-2 bg-slate-800 text-white text-[9px] font-bold px-2 py-1 rounded-full shadow-md z-10"
         >
           Bỏ lọc
         </button>
       )}
       <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 w-full flex items-center gap-2">
         <Shield size={12} className="text-indigo-500" /> Hệ thống Phân hạng Đối tác Nu Skin
       </div>
       {Object.entries(TIER_CONFIG).reverse().map(([tier, cfg]) => (
         <div 
           key={tier} 
           className={`flex items-center gap-2 group relative ${onTierClick ? 'cursor-pointer hover:bg-slate-50 p-1 -m-1 rounded-lg' : 'cursor-help'} ${activeTierFilter && activeTierFilter !== tier ? 'opacity-30 grayscale' : 'opacity-100'} transition-all`}
           onClick={() => onTierClick && onTierClick(activeTierFilter === tier ? null : tier)}
         >
           <TierBadge tier={tier} size="md" />
           <div className="flex flex-col">
              <div className="text-[9px] font-bold text-slate-700">{cfg.rate} Tỉ lệ Hoa hồng</div>
              <div className="text-[7px] font-medium text-slate-400 truncate max-w-[100px]">{cfg.perks[0]}...</div>
           </div>
           {/* Tooltip */}
           <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
             <div className="flex items-center gap-2 mb-2">
                <TierBadge tier={tier} />
                <div className="text-[9px] font-black text-indigo-400">QUYỀN LỢI</div>
             </div>
             <div className="space-y-1">
               {cfg.perks.map((perk, i) => (
                 <div key={i} className="text-[9px] text-slate-300 flex items-center gap-1.5">
                   <div className="w-1 h-1 bg-indigo-500 rounded-full" /> {perk}
                 </div>
               ))}
               <div className="mt-2 pt-2 border-t border-slate-700 text-[8px] text-indigo-300 font-bold italic">
                 Yêu cầu Doanh số {tier === 'Platinum' ? '500M' : tier === 'Gold' ? '250M' : tier === 'Silver' ? '100M' : '0M'}
               </div>
             </div>
           </div>
         </div>
       ))}
    </div>
  );
};

const LeadMagnetDemo = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ gender: 'female', age: 30, weight: 60, height: 160 });
  const [tdee, setTdee] = useState(0);
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [conversionRate, setConversionRate] = useState(10);
  const [kpiLabel, setKpiLabel] = useState('Tỷ lệ chuyển đổi KPI');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [showConsentError, setShowConsentError] = useState(false);
  const [showGdprConfirm, setShowGdprConfirm] = useState(false);
  const [gdprDeleted, setGdprDeleted] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountError, setDiscountError] = useState('');
  const [timeLeft, setTimeLeft] = useState(600);

  useEffect(() => {
    const timerId = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const VALID_CODES = ['NUSKIN10', 'BODYSCAN20', 'HEALTHY2024'];

  const validateDiscount = () => {
    if (!discountCode) return;
    if (!gdprAccepted) {
      setDiscountApplied(false);
      setDiscountError('Vui lòng đồng ý Điều khoản trước khi áp dụng mã');
      setShowConsentError(true);
      return;
    }
    if (VALID_CODES.includes(discountCode.toUpperCase())) {
      setDiscountApplied(true);
      setDiscountError('');
    } else {
      setDiscountApplied(false);
      setDiscountError('Mã không hợp lệ');
    }
  };

  const handleDeleteData = () => {
    // Log the request
    console.log("GDPR Data Erasure Request: ", { timestamp: new Date().toISOString(), session: "LeadMagnetDemo" });
    setGdprDeleted(true);
    setShowGdprConfirm(false);
    // Auto-hide success message after 5s
    setTimeout(() => setGdprDeleted(false), 5000);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (formData.age < 1 || formData.age > 120) newErrors.age = '1-120';
    if (formData.height < 50 || formData.height > 250) newErrors.height = '50-250cm';
    if (formData.weight < 20 || formData.weight > 300) newErrors.weight = '20-300kg';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculate = () => {
    if (!validateForm()) return;
    if (!gdprAccepted) {
      setShowConsentError(true);
      return;
    }
    let bmr = 10 * formData.weight + 6.25 * formData.height - 5 * formData.age;
    bmr += formData.gender === 'male' ? 5 : -161;
    setTdee(Math.round(bmr * 1.2)); // minimal activity
    setStep(2);
  };

  const validatePhone = (p: string) => {
    return /^0\d{9}$/.test(p);
  };

  const handleSubmit = () => {
    if (!validatePhone(phone)) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(3);
    }, 1500);
  };

  const progress = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div className="flex-1 w-full max-w-[320px] bg-slate-50 text-slate-800 mx-auto mt-4 border-[6px] border-slate-200 rounded-[2rem] overflow-hidden relative shadow-lg flex flex-col font-sans">
      <div className="h-1.5 w-full bg-slate-200 absolute top-0 left-0 z-50">
         <div className="h-full bg-orange-500 transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
      </div>
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 flex flex-col h-full absolute inset-0 pt-1.5"
          >
            <div className="bg-gradient-to-br from-orange-400 to-orange-500 text-white p-5 text-center pb-8 rounded-b-3xl shrink-0 shadow-sm relative">
              <button 
                className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-sm"
                onClick={() => setShowQr(true)}
              >
                <QrCode size={16} className="text-white" />
              </button>
              <h4 className="font-extrabold text-xl tracking-tight">Body Scanner<span className="text-orange-100">AI</span></h4>
              <div className="text-xs text-orange-50 mt-1 font-medium">Báo cáo Mỡ nội tạng & TDEE MIỄN PHÍ</div>
              <div className="inline-block mt-3 px-3 py-1 bg-white/20 rounded-full border border-white/30 backdrop-blur-sm shadow-sm">
                <span className="text-xs font-bold font-mono text-white flex items-center justify-center gap-1.5"><Clock size={12} className={timeLeft <= 60 ? "animate-pulse text-red-200" : ""} /> Ưu đãi kết thúc sau: {formatTime(timeLeft)}</span>
              </div>
            </div>
            
            <div className="p-5 flex-1 -mt-5 bg-slate-50 rounded-t-3xl border-t border-white shadow-[0_-8px_16px_rgba(0,0,0,0.05)] flex flex-col gap-4 overflow-y-auto">
               <motion.div className="grid grid-cols-2 gap-3"
                 initial="hidden" animate="visible"
                 variants={{
                   hidden: { opacity: 0 },
                   visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                 }}
               >
                 <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 }}} className="bg-white p-2 rounded-xl border border-slate-100 shadow-sm transition-shadow hover:shadow-md relative">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Giới tính</label>
                   <motion.select 
                     whileFocus={{ scale: 1.02 }}
                     transition={{ duration: 0.2 }}
                     className="w-full bg-transparent text-sm font-semibold outline-none text-slate-700 cursor-pointer"
                     value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}
                   >
                     <option value="female">Nữ</option>
                     <option value="male">Nam</option>
                   </motion.select>
                 </motion.div>
                 <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 }}} className={`bg-white p-2 rounded-xl border shadow-sm transition-colors relative ${errors.age ? 'border-red-400 bg-red-50/50' : 'border-slate-100 hover:border-orange-200'}`}>
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Tuổi</label>
                   <motion.input 
                     whileFocus={{ scale: 1.02 }}
                     transition={{ duration: 0.2 }}
                     type="number" className="w-full bg-transparent text-sm font-semibold outline-none text-slate-700"
                     value={formData.age} onChange={e => { setErrors({...errors, age: ''}); setFormData({...formData, age: Number(e.target.value)}) }}
                   />
                   {errors.age && <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="absolute -top-2 -right-2 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow-sm">{errors.age}</motion.span>}
                 </motion.div>
                 <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 }}} className={`bg-white p-2 rounded-xl border shadow-sm transition-colors relative ${errors.height ? 'border-red-400 bg-red-50/50' : 'border-slate-100 hover:border-orange-200'}`}>
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Chiều cao (cm)</label>
                   <motion.input 
                     whileFocus={{ scale: 1.02 }}
                     transition={{ duration: 0.2 }}
                     type="number" className="w-full bg-transparent text-sm font-semibold outline-none text-slate-700"
                     value={formData.height} onChange={e => { setErrors({...errors, height: ''}); setFormData({...formData, height: Number(e.target.value)}) }}
                   />
                   {errors.height && <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="absolute -top-2 -right-2 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow-sm">{errors.height}</motion.span>}
                 </motion.div>
                 <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 }}} className={`bg-white p-2 rounded-xl border shadow-sm transition-colors relative ${errors.weight ? 'border-red-400 bg-red-50/50' : 'border-slate-100 hover:border-orange-200'}`}>
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Cân nặng (kg)</label>
                   <motion.input 
                     whileFocus={{ scale: 1.02 }}
                     transition={{ duration: 0.2 }}
                     type="number" className="w-full bg-transparent text-sm font-semibold outline-none text-slate-700"
                     value={formData.weight} onChange={e => { setErrors({...errors, weight: ''}); setFormData({...formData, weight: Number(e.target.value)}) }}
                   />
                   {errors.weight && <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="absolute -top-2 -right-2 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow-sm">{errors.weight}</motion.span>}
                 </motion.div>
               </motion.div>
               
               {/* GDPR Consent */}
               <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                  <label className="flex items-start gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="mt-1 accent-orange-500 rounded border-slate-300 transition-all font-sans"
                      checked={gdprAccepted}
                      onChange={(e) => {
                        setGdprAccepted(e.target.checked);
                        if (e.target.checked) setShowConsentError(false);
                      }}
                    />
                    <span className="text-[9px] text-slate-500 leading-tight font-medium group-hover:text-slate-700 ml-1">
                      Tôi đồng ý Điều khoản & <span className="text-orange-500 underline decoration-orange-200">Chính sách bảo mật GDPR</span>.
                    </span>
                  </label>
                  {showConsentError && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[8px] text-red-500 font-bold mt-1 uppercase tracking-tighter">* Vui lòng chấp nhận để tiếp tục</motion.p>
                  )}
                </div>

               <div className="mt-auto flex flex-col gap-2">
                 <motion.button 
                   whileHover={{ scale: 1.02 }}
                   whileTap={{ scale: 0.95 }}
                   onClick={calculate}
                   className="w-full bg-orange-500 hover:bg-orange-600 transition-all text-white font-bold py-3.5 rounded-xl shadow-md shadow-orange-500/20 text-sm flex justify-center items-center gap-2"
                 >
                   <Activity size={18} /> Phân Tích Ngay
                 </motion.button>
                 <button 
                   onClick={() => { setFormData({ gender: 'female', age: 30, weight: 60, height: 160 }); setErrors({}); }}
                   className="text-[11px] text-slate-400 hover:text-slate-600 font-semibold underline decoration-slate-300 underline-offset-2 transition-colors"
                 >
                   Đặt lại thông tin ban đầu
                 </button>
                 <button 
                    onClick={() => setShowGdprConfirm(true)}
                    className="text-[9px] text-slate-400 hover:text-rose-500 font-medium transition-colors mt-2"
                  >
                    Yêu cầu xóa dữ liệu (GDPR Right to Erasure)
                  </button>

                  {/* GDPR Confirmation Modal */}
                  <AnimatePresence>
                    {showGdprConfirm && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
                      >
                        <motion.div 
                          initial={{ scale: 0.9, y: 20 }}
                          animate={{ scale: 1, y: 0 }}
                          className="bg-white rounded-2xl p-5 w-full shadow-2xl relative overflow-hidden"
                        >
                          <div className="absolute top-0 left-0 w-full h-1.5 bg-rose-500"></div>
                          <div className="flex flex-col items-center text-center gap-3">
                            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center">
                              <Shield size={24} />
                            </div>
                            <h5 className="font-bold text-slate-800 text-[13px]">Xác nhận xóa dữ liệu?</h5>
                            <p className="text-[10px] text-slate-500 leading-normal">Hành động này sẽ xóa vĩnh viễn thông tin quét cơ thể của bạn khỏi hệ thống CRM của Nu Skin. Bạn không thể hoàn tác.</p>
                            
                            <div className="flex gap-2 w-full mt-2">
                              <button 
                                onClick={() => setShowGdprConfirm(false)}
                                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-widest"
                              >
                                Hủy
                              </button>
                              <button 
                                onClick={handleDeleteData}
                                className="flex-1 py-2.5 rounded-xl bg-rose-500 text-white text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-rose-200"
                              >
                                Xác nhận
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* GDPR Success Notification */}
                  <AnimatePresence>
                    {gdprDeleted && (
                      <motion.div 
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 16 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 z-[70] w-[90%] bg-emerald-500 text-white p-3 rounded-xl shadow-lg border border-emerald-400 flex items-center justify-between gap-2 cursor-pointer hover:bg-emerald-600 transition-colors"
                        onClick={() => setGdprDeleted(false)}
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle2 size={18} className="shrink-0" />
                          <div className="text-[9px] font-bold leading-tight flex-1">Yêu cầu xóa dữ liệu đã thành công! Mã yêu cầu: GDPR-ER-{Math.floor(Math.random()*100000)}</div>
                        </div>
                        <Plus size={16} className="rotate-45 shrink-0 opacity-80" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {/* QR Code Modal */}
                  <AnimatePresence>
                    {showQr && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
                        onClick={() => setShowQr(false)}
                      >
                         <motion.div 
                          initial={{ scale: 0.9, y: 20 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0.9, y: 20 }}
                          onClick={e => e.stopPropagation()}
                          className="bg-white rounded-2xl p-6 w-full max-w-[280px] shadow-2xl text-center relative"
                        >
                           <button 
                             className="absolute top-3 right-3 p-1 text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors"
                             onClick={() => setShowQr(false)}
                           >
                              <Plus size={16} className="rotate-45" />
                           </button>
                           <h3 className="font-bold text-slate-800 mb-1">Mã QR Web App</h3>
                           <p className="text-[10px] text-slate-500 mb-4 px-2">Quét mã QR để mở trang Lead Magnet</p>
                           <div className="bg-slate-50 p-4 rounded-xl inline-block mb-1 border border-slate-100">
                             <QrCode size={160} className="text-slate-800" strokeWidth={1.2} />
                           </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 flex flex-col h-full absolute inset-0 pt-1.5"
          >
            <div className="bg-slate-800 text-white p-4 text-center pb-8 rounded-b-3xl shadow-sm">
              <h4 className="font-extrabold text-lg">Phân Tích Hoàn Tất 80%</h4>
              <div className="text-[10px] text-slate-300 mt-1">Hệ thống phát hiện mỡ nội tạng</div>
            </div>
            
            <div className="p-5 flex-1 -mt-5 bg-white rounded-t-3xl shadow-[0_-8px_16px_rgba(0,0,0,0.05)] border-t border-white flex flex-col gap-3 overflow-y-auto">
               
               <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }}
                  className="flex flex-col gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100"
               >
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Chỉ số BMR / TDEE</div>
                      <div className="text-xl font-black text-slate-800 mt-0.5 tracking-tight">{tdee} <span className="text-sm font-medium text-slate-400">kcal</span></div>
                    </div>
                    {(() => {
                        const bmi = formData.weight / Math.pow(formData.height / 100, 2);
                        const isHighRisk = bmi >= 23;
                        return isHighRisk ? (
                          <motion.div 
                            animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}
                            className="text-[10px] font-bold text-red-600 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full mb-1"
                          >RỦI RO CAO</motion.div>
                        ) : (
                          <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full mb-1">
                            BÌNH THƯỜNG
                          </div>
                        );
                    })()}
                  </div>
                  <div className="border-t border-slate-200/60 pt-2 mt-1">
                    <div className="flex justify-between items-center">
                      <div className="text-[10px] font-bold text-slate-500">Mỡ nội tạng (Ước tính):</div>
                      {(() => {
                          const bmi = formData.weight / Math.pow(formData.height / 100, 2);
                          const visceralStatus = bmi < 18.5 ? 'Thấp' : bmi < 23 ? 'Trung bình' : bmi < 25 ? 'Cao' : 'Rất cao';
                          const visceralColor = bmi < 18.5 ? 'text-blue-600 bg-blue-50 border-blue-100' : 
                                                bmi < 23 ? 'text-emerald-600 bg-emerald-50 border-emerald-100' :
                                                bmi < 25 ? 'text-amber-600 bg-amber-50 border-amber-100' : 'text-red-600 bg-red-50 border-red-100';
                          return (
                            <div className={`text-[10px] font-bold px-2 py-0.5 rounded ${visceralColor}`}>
                              {visceralStatus}
                            </div>
                          );
                      })()}
                    </div>
                  </div>
               </motion.div>

               <div className="mt-2 relative flex-1 min-h-[160px] flex flex-col">
                  <div className="text-[11px] font-bold text-slate-600 mb-2">Chi tiết Lộ trình cá nhân hóa:</div>
                  <div className="flex-1 bg-slate-100 rounded-xl blur-md border border-slate-200"></div>
                  
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center p-3 text-center bg-white/70 rounded-xl backdrop-blur-sm border border-white/50 shadow-sm"
                  >
                     <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                       <Lock size={24} className="text-orange-500 mb-2 drop-shadow-sm" />
                     </motion.div>
                     <div className="text-[13px] text-slate-800 font-bold leading-tight mb-3 px-2">Để lại Zalo để nhận full lộ trình & tư vấn 1-1 miễn phí!</div>
                     
                     <div className={`w-full relative ${phone && !validatePhone(phone) ? 'mb-5' : 'mb-3'}`}>
                        <motion.input 
                          whileFocus={{ scale: 1.02 }}
                          transition={{ duration: 0.2 }}
                          type="tel" placeholder="Nhập Zalo (VD: 0912...)" 
                          value={phone} onChange={e => setPhone(e.target.value)}
                          className={`w-full text-sm p-3 border rounded-xl focus:outline-none text-center bg-white shadow-sm font-semibold transition-all ${phone && !validatePhone(phone) ? 'border-red-400 focus:ring-2 focus:ring-red-500/20' : 'border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20'}`} 
                        />
                        {phone && !validatePhone(phone) && (
                          <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-[10px] text-red-500 font-bold absolute -bottom-5 w-full text-center">
                            SĐT không hợp lệ (Bắt đầu bằng 0, gồm 10 số)
                          </motion.div>
                        )}
                        {phone && validatePhone(phone) && (
                          <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500">
                            <CheckCircle2 size={18} />
                          </motion.div>
                        )}
                      </div>

                      <div className="w-full mb-3 px-2">
                         <div className="flex gap-2">
                           <input 
                             type="text" 
                             placeholder="Mã ưu đãi" 
                             value={discountCode}
                             onChange={e => setDiscountCode(e.target.value)}
                             className={`flex-1 text-[10px] p-2 border rounded-lg focus:outline-none bg-white transition-all ${discountApplied ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200'}`}
                           />
                           <button 
                             onClick={validateDiscount}
                             className="px-3 py-2 bg-slate-800 text-white text-[9px] font-bold rounded-lg uppercase"
                           >
                             Ok
                           </button>
                         </div>
                         {discountError && <p className="text-[8px] text-red-500 font-bold mt-1 text-left">{discountError}</p>}
                         {discountApplied && <p className="text-[8px] text-emerald-600 font-bold mt-1 text-left flex items-center gap-1"><Check size={10} /> Ưu đãi!</p>}
                      </div>
                     
                     <motion.button 
                       whileHover={{ scale: 1.02 }}
                       whileTap={{ scale: 0.95 }}
                       onClick={handleSubmit} disabled={isSubmitting || !validatePhone(phone)}
                       className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 transition-all text-white text-xs font-bold py-3.5 rounded-xl shadow-md shadow-orange-500/20 flex justify-center items-center gap-2"
                     >
                       {isSubmitting ? 'Đăng xử lý...' : 'Nhận Kết Quả Qua Zalo'}
                     </motion.button>
                  </motion.div>
               </div>
               <div className="text-[9px] text-slate-400 text-center font-medium mt-1 flex items-center justify-center gap-1.5">
                 <Shield size={10} className="text-emerald-500" /> Cam kết bảo mật thông tin
               </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 bg-emerald-50/50 flex flex-col justify-center items-center p-6 text-center absolute inset-0 pt-1.5"
          >
            <motion.div 
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
              className="w-16 h-16 bg-emerald-100/50 rounded-full flex items-center justify-center mb-4"
            >
              <CheckCircle2 size={40} className="text-emerald-500" />
            </motion.div>
            <motion.h4 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-extrabold text-xl text-emerald-800 mb-2 tracking-tight">Gửi Thành Công!</motion.h4>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-sm text-emerald-600/80 mb-6 font-medium leading-relaxed">Chuyên gia đang phân tích dữ liệu và sẽ gửi tư vấn qua Zalo: <strong className="text-emerald-800">{phone}</strong> trong vòng 5 phút tới.{discountApplied && <span className="block mt-2 font-bold text-emerald-700">Ưu đãi giảm giá 10% TR90 đã được kích hoạt cho bạn!</span>}</motion.p>
            
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="w-full bg-white p-4 rounded-2xl shadow-sm border border-emerald-100 mb-6 text-left">
               <div className="flex justify-between items-center mb-5 bg-emerald-50/50 p-3 rounded-xl border border-emerald-50">
                 <div className="flex-1 mr-4">
                    <input 
                      type="text" 
                      value={kpiLabel} 
                      onChange={(e) => setKpiLabel(e.target.value)}
                      className="text-[9px] uppercase font-bold text-slate-500 tracking-wider mb-0.5 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-emerald-500 focus:outline-none w-full transition-colors"
                      placeholder="Nhập tên KPI..."
                    />
                    <div className="text-3xl font-black text-emerald-600 tracking-tight">{conversionRate}<span className="text-lg ml-0.5">%</span></div>
                 </div>
                 <div className="text-right">
                    <div className="text-[9px] uppercase font-bold text-slate-500 tracking-wider mb-0.5">Thu nhập (100 Leads)</div>
                    <div className="text-3xl font-black text-emerald-600 tracking-tight">{((100 * (conversionRate / 100)) * 3).toFixed(1)}<span className="text-[10px] ml-1 text-slate-500 uppercase tracking-widest font-black">Triệu</span></div>
                 </div>
               </div>
               
               <div className="px-1">
                 <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-slate-400">Điều chỉnh Tỷ lệ</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-300">1%</span>
                    <input 
                      type="range" 
                      min="1" 
                      max="50" 
                      value={conversionRate} 
                      onChange={e => setConversionRate(Number(e.target.value))} 
                      className="flex-1 accent-emerald-500 h-2 bg-slate-100 rounded-full appearance-none cursor-pointer hover:bg-slate-200 transition-colors"
                    />
                    <span className="text-xs font-bold text-slate-400">50%</span>
                 </div>
               </div>
            </motion.div>

            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} onClick={() => { setStep(1); setPhone(''); setDiscountCode(''); setDiscountApplied(false); }} className="text-emerald-600 text-xs font-bold hover:underline transition-all">Quay lại test thử</motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ScraperSimulator = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  const start = () => {
    if (running) return;
    setRunning(true);
    setLogs([]);
    setProgress(0);
    const messages = [
      "Khởi tạo Headless Browser (Playwright)...",
      "[Proxy] Connected to vnm-proxy-rotating:8080...",
      "Navigating to fb.com/groups/giam-can-sau-sinh",
      "Injecting cookies.json -> Bypass Login Checkpoint",
      "Scrolling to simulate human behavior...",
      "Analyzing comments matching AI criteria...",
      "[Matched] UID 10045231: 'Mỡ bụng dưới khó giảm quá'",
      "[Matched] UID 10088921: 'Xin tips với ạ'",
      "Extracting profiles... Completed.",
      "Saved 12 UIDs to target pool."
    ];
    let i = 0;
    const it = setInterval(() => {
      setLogs(l => [...l, messages[i]]);
      setProgress(Math.round(((i + 1) / messages.length) * 100));
      i++;
      if(i >= messages.length) { clearInterval(it); setRunning(false); }
    }, 600);
  };

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-lg h-full flex flex-col">
       <div className="bg-slate-950 px-4 py-3 flex justify-between items-center border-b border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
            <Terminal size={14} className="text-emerald-400" /> python fb_scraper.py
          </div>
          <button onClick={start} disabled={running} className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 text-[10px] font-bold rounded flex items-center gap-1 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            <Play size={10} /> {running ? 'RUNNING...' : 'EXECUTE'}
          </button>
       </div>
       <div className="flex-1 p-4 font-mono text-[11px] leading-relaxed text-slate-400 overflow-y-auto min-h-[180px]">
          {logs.map((log, idx) => (
            <div key={idx} className="mb-1">
              <span className="text-emerald-500 mr-2">{'>'}</span> 
              <span className={log.includes('[Matched]') ? 'text-amber-300' : 'text-slate-300'}>{log}</span>
            </div>
          ))}
          {running && <div className="animate-pulse"><span className="text-emerald-500 mr-2">{'>'}</span> _</div>}
          {!running && logs.length === 0 && <div className="text-slate-600 italic">Nhấn EXECUTE để chạy giả lập Scraper...</div>}
       </div>
       {running && (
         <div className="h-1 w-full bg-slate-800">
           <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
         </div>
       )}
    </div>
  );
};

const CRMDashboardSimulator = () => {
  const [filterStr, setFilterStr] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('timeDesc');
  const [showColSettings, setShowColSettings] = useState(false);
  const [visibleCols, setVisibleCols] = useState({
    namePhone: true,
    tdee: true,
    leadSource: true,
    status: true,
    timeStr: true
  });

  const leads = [
    { id: 'LD-1', phone: '090xxxx123', name: 'Nguyễn Vân', tdee: 1800, leadSource: 'Facebook Ads', status: 'Hot', timeStr: '2 mins ago', timestamp: Date.now() - 2 * 60000 },
    { id: 'LD-4', phone: '098xxxx111', name: 'Phạm Minh', tdee: 1900, leadSource: 'Zalo ZNS', status: 'Hot', timeStr: '10 mins ago', timestamp: Date.now() - 10 * 60000 },
    { id: 'LD-2', phone: '093xxxx556', name: 'Trần Hoa', tdee: 1450, leadSource: 'Khách giới thiệu', status: 'Warm', timeStr: '15 mins ago', timestamp: Date.now() - 15 * 60000 },
    { id: 'LD-5', phone: '097xxxx321', name: 'Hoàng Tuấn', tdee: 2500, leadSource: 'Organic Search', status: 'Warm', timeStr: '45 mins ago', timestamp: Date.now() - 45 * 60000 },
    { id: 'LD-3', phone: '094xxxx998', name: 'Lê Chi', tdee: 2200, leadSource: 'TikTok Ads', status: 'Cold', timeStr: '1 hour ago', timestamp: Date.now() - 60 * 60000 },
  ];

  const fuzzyMatch = (pattern: string, str: string) => {
    pattern = '.*' + pattern.toLowerCase().split('').join('.*') + '.*';
    const re = new RegExp(pattern);
    return re.test(str.toLowerCase());
  };

  const filteredAndSortedLeads = leads
    .filter(lead => filterStr === '' || fuzzyMatch(filterStr, lead.name) || fuzzyMatch(filterStr, lead.phone))
    .filter(lead => statusFilter === 'All' || lead.status === statusFilter)
    .sort((a, b) => {
      if (sortBy === 'timeDesc') return b.timestamp - a.timestamp;
      if (sortBy === 'timeAsc') return a.timestamp - b.timestamp;
      if (sortBy === 'tdeeDesc') return b.tdee - a.tdee;
      if (sortBy === 'tdeeAsc') return a.tdee - b.tdee;
      return 0;
    });

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm h-full flex flex-col font-sans overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex justify-between items-start sm:items-center bg-slate-50/50 flex-col sm:flex-row gap-4">
        <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
          <Users size={16} className="text-blue-500" /> CRM Leads
        </h4>
        <div className="flex flex-wrap gap-2 items-center w-full sm:w-auto">
           <div className="relative flex-1 sm:flex-none">
             <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
             <input type="text" placeholder="Tìm tên, SĐT..." value={filterStr} onChange={e => setFilterStr(e.target.value)} className="pl-8 pr-3 py-1.5 w-full sm:w-40 text-xs border border-slate-200 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"/>
           </div>
           <select className="text-xs py-1.5 px-2 bg-white border border-slate-200 rounded-md outline-none focus:border-blue-500 cursor-pointer" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
             <option value="All">Tất cả Trạng thái</option>
             <option value="Hot">🔥 Hot</option>
             <option value="Warm">⚡ Warm</option>
             <option value="Cold">❄️ Cold</option>
           </select>
           <select className="text-xs py-1.5 px-2 bg-white border border-slate-200 rounded-md outline-none focus:border-blue-500 cursor-pointer" value={sortBy} onChange={e => setSortBy(e.target.value)}>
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
           </div>
        </div>
      </div>
      <div className="flex-1 overflow-auto max-h-[300px] sm:max-h-full">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50/80 text-slate-500 text-[10px] uppercase font-bold sticky top-0 backdrop-blur-sm z-10">
            <tr>
               {visibleCols.namePhone && <th className="px-4 py-3 font-semibold">Tên / SĐT</th>}
               {visibleCols.tdee && <th className="px-4 py-3 font-semibold">Chỉ số BMR</th>}
               {visibleCols.leadSource && <th className="px-4 py-3 font-semibold">Lead Source</th>}
               {visibleCols.status && <th className="px-4 py-3 font-semibold">Trạng thái</th>}
               {visibleCols.timeStr && <th className="px-4 py-3 font-semibold text-right">Cập nhật</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
             <AnimatePresence>
               {filteredAndSortedLeads.length === 0 && (
                 <tr>
                   <td colSpan={5} className="px-4 py-8 text-center text-slate-500 text-xs italic">Không tìm thấy kết quả nào.</td>
                 </tr>
               )}
               {filteredAndSortedLeads.map((lead) => (
                 <motion.tr 
                   initial={{ opacity: 0, y: -10 }} 
                   animate={{ opacity: 1, y: 0 }} 
                   exit={{ opacity: 0, x: -20 }}
                   layout
                   key={lead.id} 
                   className="hover:bg-blue-50/30 transition-colors group"
                 >
                   {visibleCols.namePhone && (
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-800">{lead.name}</div>
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5 group-hover:text-blue-500 transition-colors">{lead.phone}</div>
                    </td>
                    )}
                    {visibleCols.tdee && <td className="px-4 py-3 font-mono text-xs">{lead.tdee} kcal</td>}
                    {visibleCols.leadSource && <td className="px-4 py-3 text-xs text-slate-600">{lead.leadSource}</td>}
                    {visibleCols.status && (
                    <td className="px-4 py-3">
                       <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${
                         lead.status === 'Hot' ? 'bg-red-50 text-red-600 border border-red-100' :
                         lead.status === 'Warm' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                         'bg-slate-100 text-slate-600 border border-slate-200'
                       }`}>{lead.status === 'Hot' ? '🔥 Hot' : lead.status === 'Warm' ? '⚡ Warm' : '❄️ Cold'}</span>
                    </td>
                    )}
                    {visibleCols.timeStr && <td className="px-4 py-3 text-right text-[10px] text-slate-400">{lead.timeStr}</td>}
                 </motion.tr>
               ))}
             </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ZaloMessageSimulator = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm font-sans overflow-hidden mt-6">
      <div 
        className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 cursor-pointer hover:bg-slate-100 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
          <Smartphone size={16} className="text-blue-500" /> ZNS Live Preview
        </h4>
        <div className="text-[10px] text-slate-400 font-bold bg-white px-2 py-1 rounded border border-slate-200 uppercase tracking-widest flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div> Live
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
           <motion.div 
             initial={{ height: 0, opacity: 0 }}
             animate={{ height: 'auto', opacity: 1 }}
             exit={{ height: 0, opacity: 0 }}
             className="overflow-hidden bg-slate-200 p-4 sm:p-6"
           >
              <div className="w-full max-w-[280px] mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-300">
                 <div className="bg-blue-500 text-white p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
                       <Zap size={24} className="text-orange-500" />
                    </div>
                    <div>
                       <div className="font-bold text-sm leading-tight">Body Scanner AI</div>
                       <div className="text-[10px] text-blue-100">OA Quan tâm</div>
                    </div>
                 </div>
                 <div className="p-4 bg-slate-50/50">
                    <div className="bg-white border border-slate-100 rounded-xl p-3 shadow-sm rounded-tl-none">
                       <h5 className="font-bold text-slate-800 text-sm mb-2 text-blue-600">Báo cáo Kết quả Đo lường! 🎉</h5>
                       <p className="text-xs text-slate-600 mb-3 leading-relaxed">Chào bạn, hệ thống đã phân tích xong chỉ số cơ thể của bạn. Đây là kết quả sơ bộ:</p>
                       <div className="bg-blue-50 border border-blue-100 rounded-lg p-2 mb-3">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] text-slate-500 font-bold uppercase">Chỉ số BMR</span>
                            <span className="text-sm font-black text-slate-800">1,450 kcal</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] text-slate-500 font-bold uppercase">Mỡ nội tạng</span>
                            <span className="text-xs font-bold text-red-500">Mức Cảnh báo</span>
                          </div>
                       </div>
                       <p className="text-xs text-slate-600 font-medium leading-relaxed mb-3">Chuyên gia của chúng tôi đã chuẩn bị lộ trình khắc phục cá nhân hóa dành riêng cho bạn.</p>
                       <button className="w-full py-2 bg-blue-100 text-blue-700 font-bold text-xs rounded-lg hover:bg-blue-200 transition-colors">Xem Lộ Trình Chi Tiết</button>
                    </div>
                    <div className="text-[9px] text-center text-slate-400 mt-2 font-medium">Gửi lúc {new Date().toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})}</div>
                 </div>
              </div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AITelesaleAssistantSimulator = () => {
  const [response, setResponse] = useState('');
  const [state, setState] = useState(0); // 0: init, 1: generating, 2: done
  
  const generate = () => {
    setState(1); setResponse('');
    setTimeout(() => {
      setResponse("Chào chị Vân, em thấy chị vừa đo chỉ số BMR trên ứng dụng Body Scanner. Tình trạng mỡ hiện tại đang cần can thiệp gấp để tối ưu lại chuyển hóa. Chị có đang thấy mệt khi thức dậy không?\n\n(Tip chốt: Gửi kèm lộ trình TR90 ngay lúc này).");
      setState(2);
    }, 1500);
  };

  return (
     <div className="bg-white border border-slate-200 rounded-xl shadow-sm h-full flex flex-col font-sans">
       <div className="p-4 border-b border-slate-100 bg-amber-50/30">
          <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
            <Zap size={16} className="text-amber-500" /> AI Telesale Copilot
          </h4>
          <p className="text-xs text-slate-500 mt-1">Tạo kịch bản chốt Sale theo ngữ cảnh của Lead.</p>
       </div>
       <div className="p-4 flex flex-col gap-3 flex-1 bg-slate-50/30">
          <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm">
             <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Thông tin bối cảnh</div>
             <div className="flex gap-2">
               <span className="bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded font-bold">Khách: Nữ, 32 tuổi</span>
               <span className="bg-red-100 text-red-800 text-[10px] px-2 py-0.5 rounded font-bold">Quan tâm: Giảm mỡ</span>
             </div>
          </div>
          
          <div className="flex-1 bg-white border border-slate-200 rounded-lg p-3 shadow-inner relative flex flex-col justify-end min-h-[140px]">
             {state === 0 && <div className="text-xs text-slate-400 absolute inset-0 flex items-center justify-center italic">Nhấn Generate để tạo kịch bản...</div>}
             {state === 1 && <div className="text-xs text-amber-500 absolute inset-0 flex items-center justify-center animate-pulse gap-2"><RefreshCw size={14} className="animate-spin" /> Đang phân tích dữ liệu...</div>}
             {state === 2 && <div className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed animate-in fade-in zoom-in-95 duration-300">{response}</div>}
          </div>

          <button onClick={generate} disabled={state === 1} className="w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold text-xs py-2.5 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2">
             <Zap size={14} /> {state === 1 ? 'PROCESSING...' : 'GENERATE SCRIPT'}
          </button>
       </div>
     </div>
  );
};


const ROICalculator = () => {
  const [leads, setLeads] = useState(150);
  const [conversionRate, setConversionRate] = useState(10);
  const averageDealSize = 3000000; // 3M VND
  const commissionRate = 0.3; // 30%
  
  const convertedCustomers = Math.round(leads * (conversionRate / 100));
  const totalRevenue = convertedCustomers * averageDealSize;
  const netCommission = totalRevenue * commissionRate;

  return (
     <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg text-slate-100 relative overflow-hidden mt-2">
        <div className="absolute top-0 right-0 p-4 opacity-10"><Zap size={64} /></div>
        <h4 className="text-sm font-bold text-amber-400 mb-4 flex items-center gap-2"><Activity size={14}/> Dự phóng ROI Tiềm năng Mọi Spa (Interactive)</h4>
        
        <div className="space-y-4 mb-6">
           <div>
             <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400 font-bold uppercase tracking-wider">Lượng Leads (Tự động)</span>
                <span className="font-black text-white">{leads} leads</span>
             </div>
             <input type="range" min="10" max="500" value={leads} onChange={e => setLeads(Number(e.target.value))} className="w-full accent-amber-500 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer" />
           </div>
           
           <div>
             <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400 font-bold uppercase tracking-wider">Tỷ lệ C.Đổi (%)</span>
                <span className="font-black text-blue-400">{conversionRate}%</span>
             </div>
             <input type="range" min="1" max="30" value={conversionRate} onChange={e => setConversionRate(Number(e.target.value))} className="w-full accent-blue-500 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer" />
           </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-slate-800/80 p-3 rounded-lg text-center border border-slate-700 transition-all hover:bg-slate-800">
            <div className="text-[10px] text-slate-400 mb-1 font-bold uppercase tracking-wider line-clamp-1">Khách Chốt</div>
            <div className="text-xl font-black text-white"><motion.span key={convertedCustomers} initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}}>{convertedCustomers}</motion.span></div>
          </div>
          <div className="bg-slate-800/80 p-3 rounded-lg text-center border border-slate-700 transition-all hover:bg-slate-800">
            <div className="text-[10px] text-slate-400 mb-1 font-bold uppercase tracking-wider line-clamp-1">Phí Trả Ads</div>
            <div className="text-xl font-black text-emerald-400">0đ</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 p-4 rounded-lg flex items-center justify-between relative overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-200/10 to-amber-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
           <div className="relative z-10">
             <div className="text-[10px] text-amber-200 uppercase font-bold tracking-wider mb-0.5">Lợi Nhuận Gốc Chia Sẻ</div>
             <div className="text-[10px] text-amber-500/80 font-medium">Hoa hồng 30% từ Doanh số Gói liệu trình</div>
           </div>
           <div className="text-xl sm:text-2xl font-black text-amber-400 relative z-10"><motion.span key={netCommission} initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}}>{(netCommission / 1000000).toLocaleString('vi-VN')}M</motion.span> VNĐ</div>
        </div>
     </div>
  );
};

const CalendarBookingSimulator = () => {
  const [appointments, setAppointments] = useState([
    { id: 1, time: '10:00', type: 'Tư vấn BMR - Khách Ngọc Anh', detail: 'Zalo Meeting • SĐT: 094xxx', status: 'upcoming' },
    { id: 2, time: '14:30', type: 'Đo inBody tại Spa', detail: 'Cơ sở Q1 • Khách Hoàng Nam', status: 'upcoming' },
    { id: 3, time: '16:00', type: 'Review Kết quả TR90', detail: 'Tuần 2 • Khách Mai Hương', status: 'completed' },
  ]);
  const [newTime, setNewTime] = useState('');
  const [newTitle, setNewTitle] = useState('');
  
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 right-0 p-4 opacity-5"><Calendar size={100} /></div>
      <h3 className="text-lg font-bold text-slate-800 mb-2 relative z-10">Lịch hẹn TDEE / Tư vấn</h3>
      <p className="text-sm text-slate-600 mb-6 w-3/4 relative z-10">Đồng bộ 2 chiều với Google Calendar. Khách nhận ZNS nhắc nhở trước 2h.</p>
      
      <div className="flex gap-2 mb-4 relative z-10">
        <input type="time" value={newTime} onChange={e => setNewTime(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-xs" />
        <input type="text" placeholder="Tiêu đề cuộc hẹn..." value={newTitle} onChange={e => setNewTitle(e.target.value)} className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-xs" />
        <button onClick={() => {
          if(newTime && newTitle) {
            setAppointments([...appointments, { id: Date.now(), time: newTime, type: newTitle, detail: 'Manual Add', status: 'upcoming'}].sort((a,b) => a.time.localeCompare(b.time)));
            setNewTime(''); setNewTitle('');
          }
        }} className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10px] px-4 py-2 rounded-lg uppercase tracking-wider">Thêm</button>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col gap-3 flex-1 overflow-y-auto relative z-10">
         {appointments.map(app => (
           <div key={app.id} className={`flex justify-between items-center bg-white p-3 rounded-lg border border-slate-100 shadow-sm ${app.status === 'completed' ? 'opacity-60' : ''}`}>
              <div className="flex items-center gap-3">
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${app.status === 'upcoming' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>{app.time}</div>
                 <div>
                   <div className="text-xs font-bold text-slate-800">{app.type}</div>
                   <div className="text-[10px] text-slate-500">{app.detail}</div>
                 </div>
              </div>
              <div className={`text-[10px] font-bold px-2 py-1 rounded ${app.status === 'upcoming' ? 'text-amber-600 bg-amber-50' : 'text-slate-500 bg-slate-100'}`}>
                {app.status === 'upcoming' ? 'Sắp diễn ra' : 'Hoàn thành'}
              </div>
           </div>
         ))}
      </div>
    </div>
  );
};

const FulfillmentSimulator = () => {
  const [orders, setOrders] = useState([
    { id: 'VN-2024-9981', items: 'Bộ giải pháp TR90 System (Vanilla)', pv: 1000, status: 'Đang giao hàng', color: 'emerald', icon: <Package size={24}/> },
    { id: 'VN-2024-9982', items: 'Đơn sỉ Spa - LifePak (x10)', pv: 500, status: 'Chờ thanh toán', color: 'slate', icon: <ShoppingCart size={24}/> },
    { id: 'VN-2024-9983', items: 'ageLOC R2', pv: 250, status: 'Hoàn tất', color: 'blue', icon: <CheckCircle2 size={24}/> }
  ]);
  const [isSyncing, setIsSyncing] = useState(false);

  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 right-0 p-4 opacity-5"><ShoppingCart size={100} /></div>
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Trạng thái Đơn hàng Khu vực</h3>
          <p className="text-sm text-slate-600 max-w-sm">Liên kết trực tiếp với kho tổng. Cập nhật trạng thái tự động và tính PV trực tiếp vào hệ thống Velocity.</p>
        </div>
        <button 
          onClick={() => { setIsSyncing(true); setTimeout(() => setIsSyncing(false), 2000); }} 
          className="flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
        >
          <RefreshCw size={14} className={isSyncing ? 'animate-spin' : ''} /> {isSyncing ? 'Đang đồng bộ...' : 'Đồng bộ Kho'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
          <div className="text-[10px] font-black uppercase text-indigo-500 mb-1">Tổng PV Hiện Tại</div>
          <div className="text-2xl font-black text-indigo-700">1,750 <span className="text-xs font-normal">PV</span></div>
        </div>
        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
          <div className="text-[10px] font-black uppercase text-emerald-500 mb-1">Đơn hàng Tuần</div>
          <div className="text-2xl font-black text-emerald-700">12 <span className="text-xs font-normal">Đơn</span></div>
        </div>
      </div>
      
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col gap-3 flex-1 overflow-y-auto relative z-10">
         {orders.map(order => (
           <div key={order.id} className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3">
                 <div className={`text-${order.color}-500`}>{order.icon}</div>
                 <div>
                   <div className="text-xs font-bold text-slate-800">{order.items}</div>
                   <div className="text-[10px] text-slate-500">Đơn #{order.id} • +{order.pv} PV</div>
                 </div>
              </div>
              <div className={`text-[10px] font-bold text-${order.color}-600 bg-${order.color}-50 px-2 py-1 rounded`}>{order.status}</div>
           </div>
         ))}
      </div>
    </div>
  );
};

const AIB2CBotSimulator = () => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Chào bạn, để tính lượng Calo cần nạp mỗi ngày, bạn cho mình xin chiều cao và cân nặng nhé!' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if(!input.trim()) return;
    setMessages(prev => [...prev, { sender: 'user', text: input }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot', text: 'Tuyệt vời! Theo thông số của bạn, BMR rơi vào khoảng 1450 kcal. Bạn có muốn nhận lộ trình chi tiết qua Zalo không?' }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 right-0 p-4 opacity-5"><Bot size={100} /></div>
      <h3 className="text-lg font-bold text-slate-800 mb-2 relative z-10">Bot Tư vấn TDEE Web Widget</h3>
      <p className="text-sm text-slate-600 mb-6 w-3/4 relative z-10">Chatbot AI tích hợp website đối tác/Spa. Thu thập thông tin tự nhiên và đẩy về CRM.</p>
      
      <div className="bg-[#f4f5f7] border border-slate-200 rounded-xl flex flex-col flex-1 shadow-inner relative overflow-hidden">
         <div className="bg-teal-600 text-white p-3 text-xs font-bold flex justify-between items-center shadow-md z-10">
            <div className="flex items-center gap-2"><Bot size={16}/> Tuvan.AI - Chuyên gia Sức khỏe</div>
         </div>
         <div className="p-4 space-y-3 text-[11px] flex-1 overflow-y-auto">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-2.5 rounded-2xl max-w-[80%] shadow-sm ${msg.sender === 'user' ? 'bg-teal-100 text-teal-900 rounded-tr-sm' : 'bg-white text-slate-800 rounded-tl-sm border border-slate-100'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="bg-white p-2.5 rounded-xl rounded-tl-sm w-16 shadow-sm border border-slate-100 flex gap-1 items-center justify-center">
                <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce delay-200"></div>
              </div>
            )}
         </div>
         <div className="p-3 bg-white border-t border-slate-200 flex gap-2">
            <input 
              type="text" 
              value={input} 
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Nhập tin nhắn..." 
              className="flex-1 text-xs border border-slate-200 rounded-full px-3 py-1.5 outline-none focus:border-teal-500"
            />
            <button onClick={handleSend} className="bg-teal-600 hover:bg-teal-700 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors">
              <Send size={12} className="ml-1" />
            </button>
         </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeModule, setActiveModule] = useState<number | null>(null);
  const [isLaunching, setIsLaunching] = useState(false);

  const handleLaunch = () => {
    setIsLaunching(true);
    setTimeout(() => {
      setIsLaunching(false);
      setActiveModule(null); // return to overview
    }, 2500);
  };

  const renderOverview = () => (
    <div>
      {/* Executive Summary Section */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 relative shadow-sm mt-4">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-emerald-500 to-orange-500 rounded-t-xl"></div>
        <h2 className="text-sm text-slate-800 mb-5 uppercase tracking-widest font-black flex items-center gap-2">
          <Shield size={18} className="text-emerald-500" /> Hệ thống Tăng trưởng (Zero-Ad Pipeline)
        </h2>
        <div className="space-y-4 text-sm text-slate-600 leading-relaxed font-medium">
          <p>
            <strong className="text-slate-900 bg-slate-100 px-2 py-0.5 rounded mr-1">Tóm tắt Chiến lược:</strong> 
            Hệ thống là một <span className="font-bold text-slate-800">"Cỗ máy Growth Hacking"</span> khép kín, hoạt động không cần ngân sách quảng cáo. Bắt đầu từ thu thập traffic tự nhiên trên MXH, tạo phễu thu hút (Lead Magnet Web App), lưu trữ data trên Supabase, tự động cảnh báo (n8n), và chốt sales qua kịch bản cá nhân hóa (AI Copilot). Tối ưu hóa chuỗi giá trị <strong className="text-blue-600">Velocity (Nu Skin)</strong> cho tệp B2B.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
             <div className="p-5 border border-emerald-100 bg-emerald-50/50 rounded-xl hover:shadow-md transition-shadow">
                <h3 className="text-emerald-700 font-bold mb-3 uppercase text-xs flex items-center gap-2 tracking-wide">
                   <CheckCircle2 size={16} /> Feasibility Index: Rất Khả Thi
                </h3>
                <ul className="space-y-2 text-xs text-slate-700 font-normal">
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5 font-bold">•</span> Công nghệ nguồn mở & Serverless đáp ứng trọn vẹn "Phễu 0 Đồng".</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5 font-bold">•</span> Kiến trúc Micro-services, dễ dàng bóc tách từng phần.</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5 font-bold">•</span> Đóng gói hoàn hảo làm Mồi Nhử B2B đi đàm phán với chủ Spa/Gym.</li>
                </ul>
             </div>
             <div className="p-5 border border-amber-100 bg-amber-50/50 rounded-xl hover:shadow-md transition-shadow">
                <h3 className="text-amber-700 font-bold mb-3 uppercase text-xs flex items-center gap-2 tracking-wide">
                  <Activity size={16} /> Điểm Cần Kiểm Soát (Risks)
                </h3>
                <ul className="space-y-2 text-xs text-slate-700 font-normal">
                  <li className="flex items-start gap-2"><span className="text-amber-500 mt-0.5 font-bold">•</span> <strong className="text-slate-900">Tech:</strong> Scraping cần bypass cơ chế Anti-bot mạnh của FB.</li>
                  <li className="flex items-start gap-2"><span className="text-amber-500 mt-0.5 font-bold">•</span> <strong className="text-slate-900">UX Lead:</strong> Bắt buộc xin SĐT, form Web phải tạo đủ rào cản tò mò (Curiosity Hook).</li>
                </ul>
             </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mt-6">
        {[
          { id: 1, name: 'Lưu lượng', color: 'emerald', icon: <Search size={14} />, desc: 'Bot thu thập Dữ liệu' },
          { id: 2, name: 'Khách tiềm năng', color: 'orange', icon: <Users size={14} />, desc: 'Công cụ Web TDEE' },
          { id: 3, name: 'Tự động hóa', color: 'blue', icon: <RefreshCw size={14} />, desc: 'n8n & Supabase' },
          { id: 4, name: 'Vận hành', color: 'amber', icon: <Headset size={14} />, desc: 'B2B & Kịch bản Telesale' },
          { id: 5, name: 'Đồng bộ', color: 'violet', icon: <Settings2 size={14} />, desc: 'Bảo mật & Kích hoạt' },
          { id: 6, name: 'Affiliate', color: 'pink', icon: <Share2 size={14} />, desc: 'KOC & Đối tác' },
          { id: 7, name: 'Nội dung', color: 'teal', icon: <PenTool size={14} />, desc: 'Bài đăng Viral AI' },
          { id: 8, name: 'Phân tích', color: 'indigo', icon: <LineChartIcon size={14} />, desc: 'Chỉ số Phễu' },
          { id: 9, name: 'Velocity', color: 'cyan', icon: <Wallet size={14} />, desc: 'Logic Hoa hồng' },
          { id: 10, name: 'Kênh', color: 'rose', icon: <MessageSquare size={14} />, desc: 'Luồng ZNS & SMS' },
          { id: 11, name: 'Thống kê B2B', color: 'indigo', icon: <BarChart3 size={14} />, desc: 'Hiệu suất Đối tác' },
          { id: 12, name: 'CRM B2B', color: 'blue', icon: <Globe size={14} />, desc: 'Quy trình Franchise' },
          { id: 13, name: 'Đối tác Hub', color: 'purple', icon: <Award size={14} />, desc: 'Cổng thông tin & Hỗ trợ' },
          { id: 14, name: 'Đặt lịch', color: 'emerald', icon: <Calendar size={14} />, desc: 'Calendar & Booking' },
          { id: 15, name: 'Kho & Đơn hàng', color: 'amber', icon: <ShoppingCart size={14} />, desc: 'Quản lý PV & Fulfillment' },
          { id: 16, name: 'B2C Bot', color: 'teal', icon: <Bot size={14} />, desc: 'Trợ lý AI TDEE cho End-user' }
        ].map((mod) => (
          <div 
            key={mod.id}
            onClick={() => setActiveModule(mod.id)}
            className={`bg-white rounded-xl border border-slate-200 overflow-hidden cursor-pointer hover:shadow-lg transition-all group hover:scale-[1.02] flex flex-col`}
          >
            <div className={`h-1.5 w-full bg-${mod.color}-500`}></div>
            <div className={`p-4 flex-1 bg-${mod.color}-50/30 group-hover:bg-${mod.color}-50 transition-colors`}>
               <div className={`text-xs text-${mod.color}-600 uppercase tracking-widest font-black flex items-center gap-1.5 mb-1`}>
                 {mod.icon} Mod {`0${mod.id}`}
               </div>
               <div className="text-[11px] text-slate-500 font-semibold">{mod.name} / {mod.desc}</div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );

  const renderModule1 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button 
          onClick={() => setActiveModule(null)}
          className="p-2.5 bg-white border border-slate-200 hover:border-emerald-500 hover:text-emerald-600 transition-colors rounded-xl shadow-sm"
        >
          <Home size={18} />
        </button>
        <h2 className="text-xl text-emerald-700 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 01: Lưu lượng (Hệ thống Quét Data)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strategy Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-xs uppercase text-slate-800 font-bold tracking-widest mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Shield size={16} className="text-emerald-500" /> Chiến Lược & Bypass Anti-bot
            </h3>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed font-medium">
              <p>Hệ thống dùng <strong>Headless Python Browsing</strong> cào tự động bình luận mục tiêu thay vì chạy Ads tốn kém.</p>
              <ul className="list-disc pl-5 space-y-2 mt-3 text-slate-500">
                <li><strong className="text-slate-800">playwright-stealth:</strong> Ẩn webdriver flag, tránh bị khoá.</li>
                <li><strong className="text-slate-800">Proxy Trạm Mạng VN:</strong> Dùng Residential Proxy giá rẻ chống checkpoint IP.</li>
                <li><strong className="text-slate-800">State Injection:</strong> Chỉ Login bằng tay 1 lần lấy `cookies.json`. Bot nạp cookie thay vì gõ Mật khẩu liên tục.</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-xs uppercase text-slate-800 font-bold tracking-widest mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
              <MessageSquare size={16} className="text-emerald-500" /> Kịch Bản Phễu Bắt Đầu
            </h3>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm italic text-slate-600 leading-relaxed relative">
              <span className="absolute top-2 left-2 text-3xl leading-none font-serif text-slate-200">"</span>
              <div className="relative z-10 pl-4">
                 Dạ dạo này thấy đồ thị Inbody của nhiều chị sai số nhiều. Em đang xài tool đo tự động từ AI để phân tích Mỡ nội tạng với BMR. Chị bấm vào web này tự đo giùm em một xíu để nó ra form người nha: 
                 <br/><strong className="text-emerald-600 font-sans mt-2 inline-block not-italic">tdee-scanner.ai.com</strong>
              </div>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-3 text-right">Mục tiêu: Đẩy Traffic vào Web Tool &rarr;</p>
          </div>
        </div>

        {/* Live Simulator Section */}
        <div className="h-full min-h-[400px]">
           <ScraperSimulator />
        </div>
      </div>
    </div>
  );

  const renderModule2 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(1)} className="p-2.5 bg-white border border-slate-200 hover:border-orange-500 hover:text-orange-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-orange-600 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 02: Phễu Thu hút (Web app)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Logic Section */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-xs uppercase text-slate-800 font-bold tracking-widest mb-6 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Zap size={16} className="text-orange-500" /> Phễu Chuyển Đổi Tối Ưu UX
          </h3>
          <div className="relative border-l border-slate-200 mb-4 ml-3 space-y-8">
            
             <div className="relative pl-6">
               <div className="absolute -left-3 top-0 bg-white p-1 rounded-full"><div className="w-4 h-4 bg-orange-100 border-2 border-orange-500 rounded-full"></div></div>
               <div className="text-xs font-black uppercase text-orange-600 mb-1">1. Gây Báo Động (Hook)</div>
               <div className="text-sm text-slate-600 font-medium leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                 Thu thập chỉ số căn bản (Tuổi, Chiều cao, Cân nặng). Hệ thống hiển thị cảnh báo một phần (Chỉ hiển thị BMR và gán nhãn Rủi Ro Lão Hóa).
               </div>
             </div>

             <div className="relative pl-6">
               <div className="absolute -left-3 top-0 bg-white p-1 rounded-full"><div className="w-4 h-4 bg-orange-100 border-2 border-orange-500 rounded-full"></div></div>
               <div className="text-xs font-black uppercase text-orange-600 mb-1">2. Khoá Nội Dung (Gated)</div>
               <div className="text-sm text-slate-600 font-medium leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                 Biểu đồ chi tiết, thực đơn, lộ trình tập (TR90) bị <strong>Làm mờ (Blur)</strong>. Bật Popup bắt buộc nhập Zalo/SĐT để "Nhận Full Báo Cáo miễn phí".
               </div>
             </div>

             <div className="relative pl-6">
               <div className="absolute -left-3 top-0 bg-white p-1 rounded-full"><div className="w-4 h-4 bg-orange-100 border-2 border-orange-500 rounded-full"></div></div>
               <div className="text-xs font-black uppercase text-orange-600 mb-1">3. Push Data & Connect</div>
               <div className="text-sm text-slate-600 font-medium leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                 Dữ liệu SĐT + BMR được Push thẳng qua <strong>Webhook (n8n)</strong> để lưu DB và báo cho Telesale lập tức nhấc máy gọi.
               </div>
             </div>
          </div>
        </div>

        {/* Live Demo */}
        <div className="bg-slate-100 rounded-xl border border-slate-200 p-6 flex flex-col justify-center items-center relative overflow-hidden shadow-inner">
           <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest shadow-sm">
              Live Demo
           </div>
           
           <LeadMagnetDemo />
           
        </div>
      </div>
    </div>
  );

  const renderModule3 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(2)} className="p-2.5 bg-white border border-slate-200 hover:border-blue-500 hover:text-blue-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-blue-600 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 03: Tự động hóa (CRM & Webhook)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
           <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
             <h3 className="text-xs uppercase text-slate-800 font-bold tracking-widest mb-5 flex items-center gap-2 border-b border-slate-100 pb-3">
               <RefreshCw size={16} className="text-blue-500" /> Cụm Tự Động (n8n Logic)
             </h3>

             <div className="bg-slate-50 p-5 rounded-xl border border-blue-100 flex flex-col items-center gap-3 relative">
                 <div className="w-full max-w-[200px] bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-center">
                    <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded block mb-1 w-max mx-auto">Trigger</span>
                    <strong className="text-xs text-slate-800 block">Webhook Ingestion</strong>
                 </div>
                 <div className="w-1 absolute left-1/2 -translate-x-1/2 h-full bg-slate-200 z-0"></div>
                 <ArrowRight size={16} className="text-slate-400 rotate-90 z-10 bg-slate-50" />
                 
                 <div className="w-full max-w-[200px] bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-center z-10 flex items-center gap-2 justify-center">
                    <Shield size={16} className="text-emerald-500" />
                    <div className="text-left">
                       <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded block mb-0.5 w-max">Supabase</span>
                       <strong className="text-xs text-slate-800 block leading-tight">Upsert Row</strong>
                    </div>
                 </div>
                 <ArrowRight size={16} className="text-slate-400 rotate-90 z-10 bg-slate-50" />

                 <div className="w-full flex justify-between gap-4 z-10">
                    <div className="flex-1 bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-center border-t-2 border-t-blue-500">
                      <strong className="text-xs text-slate-800 mb-1 block">Zalo ZNS</strong>
                      <span className="text-[10px] text-slate-500">Auto Chào SMS</span>
                    </div>
                    <div className="flex-1 bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-center border-t-2 border-t-indigo-500">
                      <strong className="text-xs text-slate-800 mb-1 block">B2B Relay</strong>
                      <span className="text-[10px] text-slate-500">Partner CRM Sync</span>
                    </div>
                    <div className="flex-1 bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-center border-t-2 border-t-amber-500">
                      <strong className="text-xs text-slate-800 mb-1 block">Tele Bot</strong>
                      <span className="text-[10px] text-slate-500">Báo Sale Call</span>
                    </div>
                 </div>
             </div>
           </div>
        </div>

        <div className="flex flex-col gap-6">
           <CRMDashboardSimulator />
           <ZaloMessageSimulator />
        </div>
      </div>
    </div>
  );

  const renderModule4 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(3)} className="p-2.5 bg-white border border-slate-200 hover:border-amber-500 hover:text-amber-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-amber-600 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 04: Vận hành & Nhượng quyền B2B
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[400px]">
        {/* Deal flow */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col">
          <h3 className="text-xs uppercase text-slate-800 font-bold tracking-widest mb-5 flex items-center gap-2 border-b border-slate-100 pb-3">
            <CheckCircle2 size={16} className="text-amber-500" /> "Zero To Franchise" B2B Deck
          </h3>
          
          <div className="flex-1 space-y-4">
             <div className="bg-slate-50 p-4 border border-slate-200 rounded-xl hover:border-amber-200 transition-colors shadow-sm">
                <h4 className="text-sm font-bold text-slate-800 mb-1">Nỗi Đau Chủ Spa / Gym</h4>
                <p className="text-xs text-slate-600 font-medium">Khách quá vãng hiếm hoi, chạy Ads CPL quá cao (300k+/Lead), Telesale nghỉ việc liên tục.</p>
             </div>
             
             <div className="bg-amber-50 p-4 border border-amber-200 rounded-xl shadow-sm">
                <h4 className="text-sm font-bold text-amber-800 mb-1 flex items-center gap-2"><Lock size={14}/>Offer Bất Khả Kháng (The Hook)</h4>
                <p className="text-xs text-amber-700/80 font-medium leading-relaxed">
                  "Em bàn giao cho anh chị <strong>Toàn bộ Cỗ máy tự động này (Bot cào fb, Form App thu phễu, CRM) HOÀN TOÀN MIỄN PHÍ!</strong> Lead tự đổ về. Chị không tốn phí Ads nào cả."
                </p>
             </div>

             <div className="bg-emerald-50 p-4 border border-emerald-200 rounded-xl shadow-sm">
                <h4 className="text-sm font-bold text-emerald-800 mb-1 flex items-center gap-2"><CheckCircle2 size={14}/>Win-Win Velocity Điều Kiện</h4>
                <p className="text-xs text-emerald-700/80 font-medium leading-relaxed">
                  "Chỉ cần phần backend trị liệu (Giảm mỡ/Thon gọn), anh chị dùng dòng sp TR90 Nu Skin thông qua hệ thống của em. Hai bên chia hoa hồng theo khối lượng (Velocity Block)."
                </p>
             </div>

             <ROICalculator />
          </div>
        </div>

        {/* AI copilot */}
        <div>
           <AITelesaleAssistantSimulator />
        </div>
      </div>
    </div>
  );

  const renderModule5 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => setActiveModule(4)} className="p-2.5 bg-white border border-slate-200 hover:border-violet-500 hover:text-violet-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-violet-600 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 05: Đồng bộ & Checklist Kích hoạt
        </h2>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
         <div className="flex items-center justify-center mb-8">
            <div className="w-20 h-20 bg-violet-100 rounded-full flex items-center justify-center shadow-inner relative before:absolute before:inset-0 before:ring-4 before:ring-violet-500/20 before:rounded-full before:animate-ping">
               <Zap size={40} className="text-violet-600" />
            </div>
         </div>
         
         <h3 className="text-center text-xl font-black text-slate-800 mb-2">Hệ Thống Đã Sẵn Sàng (All Green)</h3>
         <p className="text-center text-sm text-slate-500 font-medium mb-8 max-w-lg mx-auto">Quy trình Checklist bảo mật và Sync Data hoàn tất. Các module được tách biệt hoàn toàn nhưng đồng bộ realtime dựa trên Webhook Event.</p>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center shadow-sm">
              <Shield size={24} className="text-emerald-500 mx-auto mb-2" />
              <div className="text-xs font-bold text-slate-800 uppercase mb-1">Supabase RLS</div>
              <div className="text-[10px] text-slate-500 font-medium">Bật RLS Block all reads, chỉ allow write via POST/Webhook token.</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center shadow-sm">
              <Download size={24} className="text-blue-500 mx-auto mb-2" />
              <div className="text-xs font-bold text-slate-800 uppercase mb-1">FB Fallback Checkpoint</div>
              <div className="text-[10px] text-slate-500 font-medium">Rotate proxy IP khi Timeout. Dùng cục Cookie JSON dự phòng.</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center shadow-sm">
              <RefreshCw size={24} className="text-orange-500 mx-auto mb-2" />
              <div className="text-xs font-bold text-slate-800 uppercase mb-1">Client n8n Retry</div>
              <div className="text-[10px] text-slate-500 font-medium">React Form Auto Retry x2 nếu Push qua n8n Fail / Caching IndexedDB.</div>
            </div>
         </div>

         <div className="mt-8 text-center bg-violet-50 p-6 rounded-xl border border-violet-100 overflow-hidden relative">
            <AnimatePresence>
               {isLaunching && (
                 <motion.div 
                   initial={{ opacity: 0 }} 
                   animate={{ opacity: 1 }} 
                   exit={{ opacity: 0 }} 
                   className="absolute inset-0 bg-violet-600 z-10 flex items-center justify-center text-white"
                 >
                    <div className="flex flex-col items-center">
                       <Zap size={32} className="animate-bounce mb-2" />
                       <h4 className="font-bold text-sm tracking-widest uppercase animate-pulse">Launching Engine...</h4>
                    </div>
                 </motion.div>
               )}
            </AnimatePresence>
            <button 
               onClick={handleLaunch}
               className="bg-violet-600 hover:bg-violet-700 shadow-md shadow-violet-500/30 text-white font-bold px-8 py-3 rounded-full transition-all active:scale-95 text-sm relative z-0"
            >
               KÍCH HOẠT HỆ THỐNG LAUNCH
            </button>
            <div className="text-[10px] text-violet-400 font-mono mt-3 uppercase font-bold tracking-widest relative z-0">
               Localhost_2026 // Production Ready
            </div>
         </div>
      </div>
    </div>
  );

const AffiliateEngineSimulator = () => {
  const [copied, setCopied] = useState(false);
  const [hasGeneratedLink, setHasGeneratedLink] = useState(() => {
    return localStorage.getItem('partner_affiliate_link') !== null;
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [affiliateLink, setAffiliateLink] = useState(() => {
    return localStorage.getItem('partner_affiliate_link') || '';
  });
  
  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGenerateLink = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      const link = `https://scanner.ai/ref/partner_${randomCode}`;
      setAffiliateLink(link);
      localStorage.setItem('partner_affiliate_link', link);
      setIsGenerating(false);
      setHasGeneratedLink(true);
    }, 1500);
  };
  
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12"><Users size={60} /></div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Share2 size={20} className="text-pink-500"/> Cổng thông tin Đối tác KOC/KOL
          </h3>
          <p className="text-sm text-slate-500 font-medium max-w-lg mt-1">Hệ thống theo dõi tự động và tạo link affiliate riêng biệt cho từng chiến dịch.</p>
        </div>
        <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-100">
           <div className="text-[10px] font-black text-slate-400 uppercase px-2">Hạng Tài khoản</div>
           <TierBadge tier="Gold" size="md" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm">
          <div className="text-xs uppercase font-bold text-slate-500 mb-2">Link giới thiệu của tôi</div>
          {!hasGeneratedLink ? (
             <div className="flex flex-col gap-2">
                <button 
                  onClick={handleGenerateLink}
                  disabled={isGenerating}
                  className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs py-2 rounded transition-colors disabled:opacity-50"
                >
                  {isGenerating ? 'Đang khởi tạo...' : 'Tạo Link Affiliate (Chỉ 1 lần)'}
                </button>
             </div>
          ) : (
            <div className="flex gap-2">
              <input type="text" readOnly value={affiliateLink} className="text-xs font-mono bg-white p-2 border border-slate-200 rounded flex-1 focus:outline-none"/>
              <button 
                onClick={handleCopy}
                className={`px-3 py-2 rounded text-xs font-bold transition-colors ${copied ? 'bg-emerald-100 text-emerald-600' : 'bg-pink-100 text-pink-600 hover:bg-pink-200'}`}
              >
                {copied ? 'Đã copy!' : 'Copy'}
              </button>
            </div>
          )}
        </div>
        <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs uppercase font-bold text-slate-500 mb-1">Tổng Click Nhóm</div>
            <div className="text-2xl font-black text-pink-500">{hasGeneratedLink ? '0' : '--'}</div>
          </div>
          <div>
            <div className="text-xs uppercase font-bold text-slate-500 mb-1">Tỷ lệ Chuyển đổi</div>
            <div className="text-2xl font-black text-emerald-500">{hasGeneratedLink ? '0.0%' : '--'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

  const renderModule6 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(5)} className="p-2.5 bg-white border border-slate-200 hover:border-pink-500 hover:text-pink-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-pink-600 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 06: Hệ thống Affiliate
        </h2>
      </div>
      <AffiliateEngineSimulator />
    </div>
  );

const ContentFactorySimulator = () => {
  const [loading, setLoading] = useState(false);
  const [variant, setVariant] = useState(1);
  
  const handleRegenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setVariant(prev => prev === 1 ? 2 : 1);
      setLoading(false);
    }, 800);
  };
  
  return (
    <div className="bg-teal-50 border border-teal-100 rounded-xl p-8 shadow-sm">
      <h3 className="text-lg font-bold text-teal-800 mb-4"><PenTool className="inline mr-2"/> Kịch bản Viral Tự động</h3>
      <p className="text-sm text-teal-600/80 mb-6 font-medium">Kết nối với OpenAI API để tạo kịch bản hàng ngày cho TikTok và FB Reels nhằm điều hướng traffic về Lead Magnet.</p>
      <div className="bg-white p-5 rounded-lg border border-teal-200 shadow-sm relative overflow-hidden min-h-[160px]">
         <div className="absolute top-2 right-2 flex gap-1">
           <span className="bg-teal-100 text-teal-700 text-[10px] px-2 py-0.5 rounded font-bold uppercase">Prompt Đang hoạt động</span>
         </div>
         {loading ? (
             <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                <RefreshCw size={24} className="text-teal-500 animate-spin mb-2" />
                <span className="text-xs text-teal-600 font-bold uppercase tracking-widest animate-pulse">Đang tạo biến thể...</span>
             </div>
         ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3 font-mono text-xs text-slate-700 mt-2">
               {variant === 1 ? (
                 <>
                  <p><strong className="text-teal-600">Hook Đã tạo:</strong> "Bạn đang nghĩ mình hơi mập? Khoan, có thể đó là mỡ nội tạng đang chèn ép cơ quan."</p>
                  <p><strong className="text-teal-600">Kịch bản Video:</strong> [Show 2 hình ảnh so sánh...] - "Đừng tốn tiền đi Hút mỡ nếu chưa test cái app miễn phí này của Mỹ."</p>
                  <p><strong className="text-teal-600">Kêu gọi Hành động (CTA):</strong> "Click link Bio, tốn 2 phút, không đau đớn."</p>
                 </>
               ) : (
                 <>
                  <p><strong className="text-teal-600">Hook Đã tạo:</strong> "3 dấu hiệu cảnh báo mỡ nội tạng cao gấp 3 lần bình thường mà bạn hay bỏ qua."</p>
                  <p><strong className="text-teal-600">Kịch bản Video:</strong> [Liệt kê 3 dấu hiệu nhanh...] - "Đừng đợi bác sĩ báo tin xấu. Test ngay app AI dưới link này."</p>
                  <p><strong className="text-teal-600">Kêu gọi Hành động (CTA):</strong> "Quét cơ thể tự động, nhận kết quả trong 5 phút ở Bio."</p>
                 </>
               )}
            </motion.div>
         )}
         <button disabled={loading} onClick={handleRegenerate} className="mt-4 w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold py-2 rounded text-sm transition-colors relative z-0 flex items-center justify-center gap-2">
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Tạo lại Kịch bản
         </button>
      </div>
    </div>
  );
};

  const renderModule7 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(6)} className="p-2.5 bg-white border border-slate-200 hover:border-teal-500 hover:text-teal-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-teal-600 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 07: Xưởng Nội dung AI
        </h2>
      </div>
      <ContentFactorySimulator />
    </div>
  );

const FunnelAnalyticsSimulator = () => {
  return (
    <div className="bg-slate-900 rounded-xl p-8 shadow-lg text-white">
      <h3 className="text-lg font-bold text-indigo-400 mb-6 flex items-center gap-2"><LineChartIcon size={20}/> Phân tích Rời bỏ Phễu (Drop-off)</h3>
      <div className="space-y-4 relative z-10 w-full pl-6">
         <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="bg-slate-800 p-4 rounded border border-slate-700 flex justify-between items-center w-full shadow-md ml-0/4 relative pt-5 group hover:border-indigo-500 transition-colors">
           <div className="absolute -left-3 -top-3 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-black shadow-lg shadow-indigo-500/20 text-[10px]">1</div>
           <div>
             <div className="text-xs text-slate-400 uppercase font-bold tracking-widest group-hover:text-indigo-300 transition-colors">Người truy cập</div>
             <div className="text-xl font-bold">12,500</div>
           </div>
           <div className="text-sm font-bold text-emerald-400">100%</div>
         </motion.div>
         <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="bg-slate-800 p-4 rounded border border-slate-700 flex justify-between items-center shadow-md -ml-2 mr-2 relative pt-5 group hover:border-indigo-500 transition-colors">
           <div className="absolute -left-3 -top-3 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-black shadow-lg shadow-indigo-500/20 text-[10px]">2</div>
           <div>
             <div className="text-xs text-slate-400 uppercase font-bold tracking-widest group-hover:text-indigo-300 transition-colors">Bắt đầu điền Form</div>
             <div className="text-xl font-bold">4,120</div>
           </div>
           <div className="text-sm font-bold text-emerald-400">32%</div>
         </motion.div>
         <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="bg-slate-800 p-4 rounded border border-slate-700 flex justify-between items-center shadow-md w-11/12 mx-auto relative pt-5 group hover:border-indigo-500 transition-colors">
           <div className="absolute -left-3 -top-3 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-black shadow-lg shadow-indigo-500/20 text-[10px]">3</div>
           <div>
             <div className="text-xs text-slate-400 uppercase font-bold tracking-widest group-hover:text-indigo-300 transition-colors">Để lại SĐT/Zalo</div>
             <div className="text-xl font-bold text-orange-400">850</div>
           </div>
           <div className="text-sm font-bold text-emerald-400">6.8%</div>
         </motion.div>
      </div>
    </div>
  );
};

  const renderModule8 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(7)} className="p-2.5 bg-white border border-slate-200 hover:border-indigo-500 hover:text-indigo-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-indigo-600 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 08: Phân tích Phễu
        </h2>
      </div>
      <FunnelAnalyticsSimulator />
    </div>
  );

const VelocityCommissionSimulator = () => {
  const [cv, setCv] = useState(2450);
  
  const handleSimulate = () => {
    if (cv >= 3000) {
      setCv(0);
    } else {
      setCv(prev => Math.min(prev + 250, 3000));
    }
  };
  
  const percentage = Math.min((cv / 3000) * 100, 100);
  
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
      <h3 className="text-lg font-bold text-cyan-700 mb-4 whitespace-nowrap"><Wallet className="inline mr-2 text-cyan-500"/> Logic Hoa hồng Doanh thu</h3>
      <p className="text-sm text-slate-600 mb-6">Tính toán Velocity blocks tự động cho đối tác. Tích hợp trực tiếp với hệ thống tích điểm Nu Skin qua API.</p>
      <div className="border border-cyan-100 bg-cyan-50/30 rounded-xl p-5 shadow-inner">
         <div className="flex items-center justify-between border-b border-cyan-100 pb-3 mb-3">
           <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Khối lượng CV Hiện tại</span>
           <span className="text-lg font-black text-cyan-600"><motion.span key={cv} initial={{opacity:0, scale:0.8}} animate={{opacity:1, scale:1}}>{cv}</motion.span> CV</span>
         </div>
         <div className="flex items-center justify-between border-b border-cyan-100 pb-3 mb-3">
           <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{cv >= 3000 ? "Đã Mở khóa Block!" : "Đang Mở khóa Block tiếp theo (3000 CV)"}</span>
           <span className={`text-lg font-black ${cv >= 3000 ? 'text-emerald-500' : 'text-amber-500'}`}>{cv >= 3000 ? "Còn 0 CV" : `Còn thiếu ${3000 - cv} CV`}</span>
         </div>
         <div className="w-full bg-slate-200 rounded-full h-2 mb-4 mt-2 overflow-hidden">
            <motion.div className={`h-2 rounded-full ${cv >= 3000 ? 'bg-emerald-500' : 'bg-cyan-500'}`} style={{width: `${percentage}%`}} animate={{width: `${percentage}%`}} transition={{duration: 0.5, ease: "easeOut"}}></motion.div>
         </div>
         <button onClick={handleSimulate} className="w-full bg-cyan-600 hover:bg-cyan-700 active:scale-[0.98] text-white font-bold py-3 px-4 rounded-xl shadow-md text-sm transition-all focus:outline-none flex justify-center gap-2 items-center">
            {cv >= 3000 ? <><RefreshCw size={16}/> Rút tiền Block & Reset</> : <><Wallet size={16}/> Giả lập Đơn hàng (+250 CV)</>}
         </button>
      </div>
    </div>
  );
};

  const renderModule9 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(8)} className="p-2.5 bg-white border border-slate-200 hover:border-cyan-500 hover:text-cyan-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-cyan-600 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 09: Thanh toán & Velocity
        </h2>
      </div>
      <VelocityCommissionSimulator />
    </div>
  );

const OmniChannelSimulator = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
       <h3 className="text-lg font-bold text-rose-600 mb-4 flex items-center gap-2"><Megaphone size={20}/> Truyền thông Đa kênh & Zalo ZNS</h3>
       <p className="text-sm text-slate-600 mb-6 font-medium">Đối với những lead không chuyển đổi ngay trong cuộc gọi đầu tiên, các chiến dịch nhỏ giọt sẽ được kích hoạt trong vòng 7 ngày để nuôi dưỡng lòng tin.</p>
       <div className="flex flex-col gap-3">
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-slate-50 border border-slate-200 p-4 rounded-lg flex items-center gap-4 hover:border-blue-300 transition-colors group cursor-pointer">
            <div className="bg-blue-100 text-blue-600 p-2 rounded-lg font-bold px-3 shadow-md shrink-0 group-hover:bg-blue-500 group-hover:text-white transition-colors">Ngày 1</div>
            <div className="flex-1">
               <div className="text-xs font-bold text-slate-800">Zalo ZNS: "Chào mừng & Báo cáo Mỡ..."</div>
               <div className="text-[10px] text-slate-500">Gửi ngay sau khi điền phễu nếu Telesale chưa gọi kịp.</div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-slate-50 border border-slate-200 p-4 rounded-lg flex items-center gap-4 hover:border-orange-300 transition-colors group cursor-pointer">
            <div className="bg-orange-100 text-orange-600 p-2 rounded-lg font-bold px-3 shadow-md shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">Ngày 3</div>
            <div className="flex-1">
               <div className="text-xs font-bold text-slate-800">SMS Trực tiếp: "Coach Linh muốn gửi thêm HD ăn uống..."</div>
               <div className="text-[10px] text-slate-500">Tái tương tác nhẹ nhàng. Chiến lược tỷ lệ mở cao.</div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-slate-50 border border-slate-200 p-4 rounded-lg flex items-center gap-4 hover:border-emerald-300 transition-colors group cursor-pointer opacity-80">
            <div className="bg-emerald-100 text-emerald-600 p-2 rounded-lg font-bold px-3 shadow-md shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors">Ngày 7</div>
            <div className="flex-1">
               <div className="text-xs font-bold text-slate-800">Voucher Đặc biệt / Lời gọi Hành động cuối</div>
               <div className="text-[10px] text-slate-500">"Tặng buổi cân đo Inbody tại phòng khám đối tác"</div>
            </div>
          </motion.div>
       </div>
    </div>
  );
};

const LeadFunnelChart = () => {
  const stages = [
    { name: 'Truy cập Phễu (Traffic)', value: 12500, drop: null, color: 'bg-blue-500' },
    { name: 'Lượt điền Form', value: 3420, drop: '72%', color: 'bg-indigo-500' },
    { name: 'Lead B2B Chất lượng', value: 850, drop: '75%', color: 'bg-violet-500' },
    { name: 'Demo / Gặp mặt', value: 120, drop: '85%', color: 'bg-purple-500' },
    { name: 'Đối tác Đã chốt', value: 24, drop: '80%', color: 'bg-emerald-500' },
  ];

  const maxValue = stages[0].value;

  return (
    <div className="space-y-6 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Toàn cảnh Phễu Chuyển đổi</h3>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
           <Zap size={10} /> 0.19% CĐ Tổng
        </div>
      </div>
      
      <div className="relative space-y-3">
        {stages.map((stage, i) => (
          <div key={i} className="flex flex-col">
            <div className="flex justify-between items-center mb-1 px-1">
              <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${stage.color}`} />
                {stage.name}
              </span>
              <span className="text-[11px] font-mono font-bold text-slate-800">{stage.value.toLocaleString()}</span>
            </div>
            
            <div className="flex flex-col gap-1 relative">
              <div className="flex-1 bg-white h-7 rounded-lg border border-slate-200 overflow-hidden flex items-center relative group shadow-sm">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(stage.value / maxValue) * 100}%` }}
                  className={`${stage.color} h-full transition-all group-hover:brightness-110`}
                />
                <div className="absolute right-2 text-[9px] font-bold text-slate-400">
                  {((stage.value / maxValue) * 100).toFixed(1)}%
                </div>
              </div>

              {i < stages.length - 1 && (
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-10 opacity-30">
                  <ArrowRight className="rotate-90 text-slate-400" size={10} />
                </div>
              )}
            </div>
            
            {stage.drop && (
              <div className="flex justify-end mt-1">
                <div className="text-[8px] font-black text-rose-400 uppercase tracking-tighter bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100">
                  -{stage.drop} Rời bỏ
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-2">
         {[
           { label: 'Giá trị TB Đơn', val: '$4.2k' },
           { label: 'Vòng đời (1 Năm)', val: '$18k' },
           { label: 'Chi phí / KH', val: '$285' }
         ].map((stat, i) => (
           <div key={i} className="bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
              <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{stat.label}</div>
              <div className="text-xs font-black text-slate-800">{stat.val}</div>
           </div>
         ))}
      </div>
    </div>
  );
};

const B2BAnalyticsSimulator = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-6 flex items-center gap-2 border-b border-slate-100 pb-3">
            <BarChart3 size={18} className="text-blue-500" /> Hiệu suất Đối tác B2B
          </h3>
          <div className="space-y-6">
            {[
              { name: 'Elite Gym Quận 1', leads: 450, conversion: 12, revenue: '1.2 tỷ', tier: 'Platinum' },
              { name: 'Siêu Spa Wellness', leads: 280, conversion: 15, revenue: '850 triệu', tier: 'Gold' },
              { name: 'Phòng Khám Đống Đa', leads: 190, conversion: 8, revenue: '420 triệu', tier: 'Silver' }
            ].map((partner, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-700">{partner.name}</span>
                    <TierBadge tier={partner.tier} />
                  </div>
                  <span className="text-xs font-bold text-blue-600">{partner.revenue} VNĐ</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${(partner.leads / 500) * 100}%` }} 
                    className="bg-blue-500 h-full rounded-full" 
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>{partner.leads} Lead đã tạo</span>
                  <span>{partner.conversion}% Tỷ lệ chuyển đổi</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
           <h3 className="text-sm font-bold text-slate-800 mb-6 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Filter size={18} className="text-indigo-500" /> Lead Flow Funnel (Interactive)
          </h3>
          <LeadFunnelChart />
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl p-6 shadow-lg text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-xs font-black text-indigo-400 uppercase tracking-[0.2em] mb-4">Cơ cấu Nguồn Lead</h3>
            {[
              { label: 'Tự động hóa LinkedIn', val: '45%', color: 'bg-blue-500' },
              { label: 'Quét data FB/IG', val: '35%', color: 'bg-pink-500' },
              { label: 'Giới thiệu ngách', val: '20%', color: 'bg-emerald-500' }
            ].map((s, i) => (
              <div key={i}>
                <div className="flex justify-between text-[10px] font-bold mb-1 uppercase tracking-wider">
                  <span>{s.label}</span>
                  <span>{s.val}</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`${s.color} h-full`} style={{ width: s.val }} />
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-2 flex flex-col justify-center items-center text-center p-6 bg-slate-800/30 rounded-2xl border border-slate-800">
             <div className="text-[10px] text-slate-400 mb-1 font-black uppercase tracking-widest">Hệ số Nhân mạng lưới</div>
             <div className="text-5xl font-black text-emerald-400 mb-2">4.2x</div>
             <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-relaxed">Mỗi đối tác hoạt động cung cấp hệ số nhân 4.2x cho tổng lượng lead thô so với việc chỉ quét data nội bộ.</p>
             <button className="mt-6 px-6 py-2 bg-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-indigo-700 transition-all border border-indigo-500/30">Tải Báo cáo PDF</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const B2BCRMSimulator = () => {
  const [deals, setDeals] = useState([
    { 
      id: 'B2B-1', 
      business: 'California Fitness', 
      sector: 'Chuỗi Gym', 
      productFocus: 'Quản lý cân nặng TR90',
      activeVelocityBlocks: 42,
      source: 'Quét LinkedIn', 
      stage: 'Đang hướng dẫn', 
      value: '500M/tháng', 
      updated: '1 giờ trước', 
      status: { sync: 'success', vault: 'success' },
      tier: 'Gold',
      salesVolume: '450M',
      commissionEarned: '135M',
      training: 'Hoàn thành',
      referralPerf: 'Xuất sắc',
      referralCount: 145,
      referralConv: '12.4%',
      referralRev: '$24,500',
      engagement: { lastLogin: '24 phút trước', tickets: 0, downloads: 12 },
      leadSourceDetails: 'Tiếp cận ra bên ngoài qua Sales Navigator',
      lastContactedDate: '2024-04-25',
      followUpRequired: true,
    },
    { 
      id: 'B2B-2', 
      business: 'Thu Cúc Clinics', 
      sector: 'Thẩm mỹ viện', 
      productFocus: 'LumiSpa iO + WellSpa',
      activeVelocityBlocks: 85,
      source: 'Trực tiếp', 
      stage: 'Đang mời chào', 
      value: '1.2B/tháng', 
      updated: '4 giờ trước', 
      status: { sync: 'success', vault: 'success' },
      tier: 'Platinum',
      salesVolume: '0M',
      commissionEarned: '0M',
      training: 'Đang học',
      referralPerf: 'N/A',
      referralCount: 42,
      referralConv: '8.1%',
      referralRev: '$12,800',
      engagement: { lastLogin: '2 ngày trước', tickets: 2, downloads: 3 },
      leadSourceDetails: 'Sự kiện giao lưu y tế triển lãm',
      lastContactedDate: '2024-04-20',
      followUpRequired: false,
    },
    { 
      id: 'B2B-3', 
      business: 'Local Box Gym', 
      sector: 'Crossfit', 
      productFocus: 'TR90 + Pharmanex',
      activeVelocityBlocks: 12,
      source: 'Giới thiệu', 
      stage: 'Đã triển khai', 
      value: '150M/tháng', 
      updated: '2 ngày trước', 
      status: { sync: 'success', vault: 'success' },
      tier: 'Silver',
      salesVolume: '120M',
      commissionEarned: '24M',
      training: 'Hoàn thành',
      referralPerf: 'Trung bình',
      referralCount: 88,
      referralConv: '5.2%',
      referralRev: '$9,400',
      engagement: { lastLogin: '1 giờ trước', tickets: 1, downloads: 8 },
      leadSourceDetails: 'Được giới thiệu bởi Đại lý Quận 4',
      lastContactedDate: '2024-04-28',
      followUpRequired: true,
    },
    { 
      id: 'B2B-4', 
      business: 'Yoga Plus Center', 
      sector: 'Phòng tập Yoga', 
      productFocus: 'Inner Focus Collagen',
      activeVelocityBlocks: 2,
      source: 'Quét FB', 
      stage: 'Tiềm năng', 
      value: 'Chưa rõ', 
      updated: '5 phút trước', 
      status: { sync: 'pending', vault: 'idle' },
      tier: 'Bronze',
      salesVolume: '0M',
      commissionEarned: '0M',
      training: 'Chưa bắt đầu',
      referralPerf: 'N/A',
      referralCount: 0,
      referralConv: '0%',
      referralRev: '$0',
      engagement: { lastLogin: 'Chưa từng', tickets: 0, downloads: 0 },
      leadSourceDetails: 'Quét thành viên nhóm sức khỏe',
      lastContactedDate: '2024-04-29',
      followUpRequired: false,
    },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newDeal, setNewDeal] = useState({
    business: '',
    sector: 'Chuỗi Gym',
    productFocus: 'Quản lý cân nặng TR90',
    source: 'Quét LinkedIn',
    leadSourceDetails: '',
    tier: 'Bronze'
  });

  const addNewDeal = () => {
    if (!newDeal.business) return;
    const deal = {
      id: `B2B-${deals.length + 1}`,
      ...newDeal,
      activeVelocityBlocks: 0,
      stage: 'Tiềm năng',
      value: 'TBD',
      updated: 'Vừa xong',
      status: { sync: 'pending', vault: 'idle' },
      salesVolume: '0M',
      commissionEarned: '0M',
      training: 'Chưa bắt đầu',
      referralPerf: 'N/A',
      referralCount: 0,
      referralConv: '0%',
      engagement: { lastLogin: 'Chưa từng', tickets: 0, downloads: 0 },
      lastContactedDate: new Date().toISOString().split('T')[0],
      followUpRequired: false,
    };
    setDeals([deal, ...deals]);
    setIsAdding(false);
    setNewDeal({
      business: '',
      sector: 'Chuỗi Gym',
      productFocus: 'Quản lý cân nặng TR90',
      source: 'Quét LinkedIn',
      leadSourceDetails: '',
      tier: 'Bronze'
    });
  };

  const [upgradeNotification, setUpgradeNotification] = useState<{ business: string, oldTier: string, newTier: string, benefits: string } | null>(null);
  const [commLog, setCommLog] = useState<{ id: string, type: 'email' | 'alert', recipient: string, subject: string, timestamp: string }[]>([]);
  const [filters, setFilters] = useState({ tier: 'All', sector: 'All', training: 'All', source: 'All', leadSourceDetails: '', searchQuery: '' });
  const [sortDateToggle, setSortDateToggle] = useState<'asc' | 'desc' | null>(null);
  const [showColSettings, setShowColSettings] = useState(false);
  const [visibleCols, setVisibleCols] = useState({
    productFocus: true,
    velocityBlocks: true,
    tierStats: true,
    leadSourceDetails: true,
    training: true,
    referral: true,
    status: true,
    followUp: true,
    lastContact: true,
    engagementActions: true
  });

  const fuzzyMatch = (pattern: string, str: string) => {
    pattern = '.*' + pattern.toLowerCase().split('').join('.*') + '.*';
    const re = new RegExp(pattern);
    return re.test(str.toLowerCase());
  };

  const filteredDeals = deals.filter(deal => {
    if (filters.tier !== 'All' && deal.tier !== filters.tier) return false;
    if (filters.sector !== 'All' && deal.sector !== filters.sector) return false;
    if (filters.training !== 'All' && deal.training !== filters.training) return false;
    if (filters.source !== 'All' && deal.source !== filters.source) return false;
    if (filters.leadSourceDetails && !deal.leadSourceDetails.toLowerCase().includes(filters.leadSourceDetails.toLowerCase())) return false;
    
    if (filters.searchQuery) {
      if (!fuzzyMatch(filters.searchQuery, deal.business) && !fuzzyMatch(filters.searchQuery, deal.leadSourceDetails)) {
        return false;
      }
    }
    
    return true;
  }).sort((a, b) => {
    if (!sortDateToggle) return 0;
    const dateA = new Date(a.lastContactedDate).getTime();
    const dateB = new Date(b.lastContactedDate).getTime();
    return sortDateToggle === 'asc' ? dateA - dateB : dateB - dateA;
  });

  const sendTierUpgradeNotifications = (business: string, newTier: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const benefits = TIER_CONFIG[newTier as keyof typeof TIER_CONFIG]?.rate 
      ? `Tỷ lệ hoa hồng ${TIER_CONFIG[newTier as keyof typeof TIER_CONFIG].rate}, ${newTier === 'Platinum' ? 'Quyền truy cập VIP Summit' : 'Hỗ trợ Ưu tiên'}`
      : 'Thưởng Đối tác Tiêu chuẩn';
    
    // 1. Personalized Email Notification
    const email = {
      id: `EMAIL-${Math.random().toString(36).substr(2, 9)}`,
      type: 'email' as const,
      recipient: `management@${business.toLowerCase().replace(/\s/g, '')}.com`,
      subject: `Chúc mừng! Hạng Đối tác Nu Skin của bạn đã lên ${newTier}`,
      details: `Đã mở khóa các lợi ích: ${benefits}`,
      timestamp
    };

    // 2. Internal Sales Team Alert
    const alert = {
      id: `ALERT-${Math.random().toString(36).substr(2, 9)}`,
      type: 'alert' as const,
      recipient: 'Nhóm Kinh doanh Nội bộ',
      subject: `Yêu cầu Hành động: ${business} đã thăng hạng lên ${newTier}`,
      details: `Tác động Doanh số: Cao. Hành động: Lên lịch gọi chào mừng và cung cấp tài sản hạng ${newTier}.`,
      timestamp
    };

    setCommLog(prev => [email, alert, ...prev].slice(0, 10));
    console.log(`[SIMULATION] Đã gửi email tới ${business}: Nâng hạng lên ${newTier}. Lợi ích: ${benefits}`);
  };

  const runTierAudit = () => {
    const updatedDeals = deals.map(deal => {
      let newTier = deal.tier;
      const salesVal = parseInt(deal.salesVolume.replace(/[^\d]/g, '')) || 0;
      const refCount = deal.referralCount;
      
      // Nu Skin Specific Tier Criteria
      if (salesVal >= 500 && deal.training === 'Hoàn thành' && refCount >= 200 && deal.tier !== 'Platinum') {
        newTier = 'Platinum';
      } else if (salesVal >= 250 && deal.training === 'Hoàn thành' && refCount >= 100 && !['Gold', 'Platinum'].includes(deal.tier)) {
        newTier = 'Gold';
      } else if (salesVal >= 100 && deal.training === 'Hoàn thành' && refCount >= 50 && !['Silver', 'Gold', 'Platinum'].includes(deal.tier)) {
        newTier = 'Silver';
      }

      if (newTier !== deal.tier) {
        const benefits = TIER_CONFIG[newTier as keyof typeof TIER_CONFIG]?.rate 
          ? `Hoa hồng ${TIER_CONFIG[newTier as keyof typeof TIER_CONFIG].rate}, ${newTier === 'Platinum' ? 'VIP Summit' : 'Hỗ trợ Ưu tiên'}`
          : 'Thưởng Tiêu chuẩn';
        setUpgradeNotification({ business: deal.business, oldTier: deal.tier, newTier, benefits });
        sendTierUpgradeNotifications(deal.business, newTier);
        // Auto-dismiss after 8s (longer for visibility)
        setTimeout(() => setUpgradeNotification(null), 8000);
      }
      
      return { ...deal, tier: newTier };
    });
    setDeals(updatedDeals);
  };

  const ReferralPerformanceChart = () => {
    // Sort by referral count for top partners
    const topPartners = [...deals]
      .filter(d => d.referralCount > 0)
      .sort((a, b) => b.referralCount - a.referralCount)
      .slice(0, 5);

    return (
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Chỉ số Hệ thống Giới thiệu (Top 5)</h4>
          <div className="flex items-center gap-4 text-[10px] font-bold">
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded bg-indigo-500"></div> Số lượng</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded bg-emerald-500"></div> Tỷ lệ CĐ</div>
          </div>
        </div>
        <div className="space-y-5">
          {topPartners.map((partner, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-bold">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-slate-700 truncate max-w-[100px] font-black">{partner.business}</span>
                  <TierBadge tier={partner.tier} size="sm" />
                </div>
                <div className="flex gap-3 font-mono">
                  <span className="text-indigo-600">{partner.referralCount}</span>
                  <span className="text-emerald-600">{partner.referralConv}</span>
                </div>
              </div>
              <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(partner.referralCount / 150) * 100}%` }}
                  className="absolute top-0 left-0 h-full bg-indigo-500 z-10"
                />
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${parseFloat(partner.referralConv) * 5}%` }} // Adjusted for visualization
                  className="absolute top-0 left-0 h-full bg-emerald-400 opacity-50 z-0"
                />
              </div>
            </div>
          ))}
          {topPartners.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-400 italic">Chưa có dữ liệu giới thiệu.</div>
          )}
        </div>
      </div>
    );
  };

  const stages = {
    'Tiềm năng': 'bg-slate-100 text-slate-600',
    'Đang mời chào': 'bg-blue-100 text-blue-600',
    'Đang thử nghiệm': 'bg-amber-100 text-amber-600',
    'Đang hướng dẫn': 'bg-indigo-100 text-indigo-600',
    'Đã triển khai': 'bg-emerald-100 text-emerald-600'
  };

  const tiers = {
    'Platinum': 'text-purple-600 bg-purple-50 border-purple-200',
    'Gold': 'text-amber-600 bg-amber-50 border-amber-200',
    'Silver': 'text-slate-600 bg-slate-50 border-slate-200',
    'Bronze': 'text-orange-600 bg-orange-50 border-orange-200'
  };

  const StatusPulse = ({ state }: { state: string }) => {
    if (state === 'success') return <Check size={12} className="text-emerald-500" />;
    if (state === 'pending') return <RefreshCw size={12} className="text-amber-500 animate-spin" />;
    return <div className="w-2 h-2 rounded-full bg-slate-300" />;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Tổng Lead B2B', val: '2,840', sub: '+18% so với tuần trước', color: 'text-blue-600' },
            { label: 'Tỷ lệ Chuyển đổi TB', val: '9.2%', sub: 'Mục tiêu: 8.5%', color: 'text-emerald-600' },
            { label: 'Cần Theo dõi', val: deals.filter(d => d.followUpRequired).length, sub: 'Cần xử lý hôm nay', color: 'text-rose-600' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
              <div className={`text-2xl font-black ${stat.color}`}>{stat.val}</div>
              <div className="text-[10px] text-slate-500 font-bold mt-1 uppercase">{stat.sub}</div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-1">
          <ReferralPerformanceChart />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden relative">
        <AnimatePresence>
          {upgradeNotification && (
            <motion.div 
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-5 py-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-700 flex flex-col sm:flex-row items-center gap-4 min-w-[320px] max-w-[90vw]"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shrink-0 shadow-lg border border-indigo-400">
                <Award size={24} className="text-white" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <div className="text-[11px] font-black text-indigo-400 uppercase tracking-widest mb-1 shadow-sm">Thăng hạng Đối tác Thành công</div>
                <div className="text-sm">
                  <strong className="text-white text-base">{upgradeNotification.business}</strong> 
                  <span className="text-slate-300 mx-1">đã đạt hạng</span> 
                  <strong className="text-amber-400 font-black uppercase text-base tracking-wide">{upgradeNotification.newTier}</strong>
                </div>
                <div className="text-xs text-slate-300 mt-1 italic font-medium">Lợi ích mới: <span className="text-emerald-400">{upgradeNotification.benefits}</span></div>
              </div>
              <button 
                onClick={() => setUpgradeNotification(null)} 
                className="absolute top-2 right-2 sm:static sm:ml-auto p-1.5 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                aria-label="Close Notification"
              >
                <RefreshCw size={14} className="rotate-45" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
            <Globe size={16} className="text-indigo-600" /> Đường ống Đối tác B2B (CRM Nâng cao)
          </h4>
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <PartnerTierLegend />
            </div>
            <button 
              onClick={runTierAudit}
              className="text-[10px] border border-emerald-200 bg-emerald-50 text-emerald-700 font-bold px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors uppercase tracking-wider flex items-center gap-1 shadow-sm"
            >
              <Award size={12} /> Kiểm tra Hạng
            </button>
            <button className="text-[10px] border border-slate-200 bg-white text-slate-600 font-bold px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors uppercase tracking-wider flex items-center gap-1">
              <RefreshCw size={12} /> Đồng bộ Tất cả
            </button>
            <button 
              onClick={() => setIsAdding(!isAdding)}
              className="text-[10px] bg-indigo-600 text-white font-bold px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors uppercase tracking-wider"
            >
              {isAdding ? 'Hủy' : 'Thêm Deal Mới'}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isAdding && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-indigo-50/50 border-b border-indigo-100 overflow-hidden"
            >
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Business Name</label>
                  <input 
                    type="text" 
                    value={newDeal.business}
                    onChange={e => setNewDeal({...newDeal, business: e.target.value})}
                    placeholder="e.g. Wellness Spa"
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Lead Source Details</label>
                  <input 
                    type="text" 
                    value={newDeal.leadSourceDetails}
                    onChange={e => setNewDeal({...newDeal, leadSourceDetails: e.target.value})}
                    placeholder="e.g. Mentioned by Dr. Nam at conference"
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Sector</label>
                  <select 
                    value={newDeal.sector}
                    onChange={e => setNewDeal({...newDeal, sector: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none"
                  >
                    <option>Gym Chain</option>
                    <option>Aesthetics</option>
                    <option>Crossfit</option>
                    <option>Yoga Studio</option>
                    <option>Medical Clinic</option>
                  </select>
                </div>
                <div className="md:col-span-3 flex justify-end gap-3">
                   <button 
                    onClick={addNewDeal}
                    className="bg-indigo-600 text-white font-black text-[10px] uppercase tracking-[0.2em] px-8 py-2.5 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                   >
                     Confirm Deal Entry
                   </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-400" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Filter By:</span>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="flex flex-col gap-1">
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Tier</span>
               <select 
                value={filters.tier}
                onChange={e => setFilters({...filters, tier: e.target.value})}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold outline-none focus:ring-2 focus:ring-indigo-500"
               >
                 <option>All</option>
                 <option>Platinum</option>
                 <option>Gold</option>
                 <option>Silver</option>
                 <option>Bronze</option>
               </select>
             </div>

             <div className="flex flex-col gap-1">
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Sector</span>
               <select 
                value={filters.sector}
                onChange={e => setFilters({...filters, sector: e.target.value})}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold outline-none focus:ring-2 focus:ring-indigo-500"
               >
                 <option>All</option>
                 <option>Gym Chain</option>
                 <option>Aesthetics</option>
                 <option>Crossfit</option>
                 <option>Yoga Studio</option>
               </select>
             </div>

             <div className="flex flex-col gap-1">
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Training</span>
               <select 
                value={filters.training}
                onChange={e => setFilters({...filters, training: e.target.value})}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold outline-none focus:ring-2 focus:ring-indigo-500"
               >
                 <option>All</option>
                 <option>Hoàn thành</option>
                 <option>Đang học</option>
                 <option>Chưa bắt đầu</option>
               </select>
             </div>

             <div className="flex flex-col gap-1">
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Lead Source</span>
               <select 
                value={filters.source}
                onChange={e => setFilters({...filters, source: e.target.value})}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold outline-none focus:ring-2 focus:ring-indigo-500"
               >
                 <option>All</option>
                 <option>Quét LinkedIn</option>
                 <option>Quét FB</option>
                 <option>Trực tiếp</option>
                 <option>Giới thiệu</option>
               </select>
             </div>

             <div className="flex flex-col gap-1">
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Find a Partner</span>
               <input 
                type="text"
                placeholder="Name, Details..."
                value={filters.searchQuery}
                onChange={e => setFilters({...filters, searchQuery: e.target.value})}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold outline-none focus:ring-2 focus:ring-indigo-500 w-32 placeholder:text-slate-300"
               />
             </div>

             <div className="flex flex-col gap-1">
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Lead Source Details</span>
               <input 
                type="text"
                placeholder="Search..."
                value={filters.leadSourceDetails}
                onChange={e => setFilters({...filters, leadSourceDetails: e.target.value})}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold outline-none focus:ring-2 focus:ring-indigo-500 w-32 placeholder:text-slate-300"
               />
             </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
             <span className="text-[10px] font-bold text-slate-400 italic">Showing {filteredDeals.length} of {deals.length} active partners</span>
             <button 
              onClick={() => setFilters({ tier: 'All', sector: 'All', training: 'All', source: 'All', leadSourceDetails: '', searchQuery: '' })}
              className="text-[10px] text-indigo-600 font-bold hover:underline"
             >
               Reset
             </button>
             <div className="relative">
               <button 
                 onClick={() => setShowColSettings(!showColSettings)}
                 className="flex items-center gap-1.5 px-2 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors ml-2"
               >
                 <Settings2 size={12} />
                 Hiển thị Cột
               </button>
               <AnimatePresence>
                 {showColSettings && (
                   <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, scale: 0.95 }}
                     className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-[60] overflow-hidden"
                   >
                     <div className="p-2 bg-slate-50 border-b border-slate-100 text-[10px] uppercase font-black text-slate-500">
                       Tùy chỉnh Cột
                     </div>
                     <div className="p-2 flex flex-col gap-1 max-h-[300px] overflow-y-auto">
                       {[
                         { id: 'productFocus', label: 'Product Focus / TDEE' },
                         { id: 'velocityBlocks', label: 'Velocity Blocks' },
                         { id: 'tierStats', label: 'Tier & Stats' },
                         { id: 'leadSourceDetails', label: 'Lead Source Details' },
                         { id: 'training', label: 'Training & Certs' },
                         { id: 'referral', label: 'Referral Flow' },
                         { id: 'status', label: 'Status' },
                         { id: 'followUp', label: 'Follow-up' },
                         { id: 'lastContact', label: 'Liên hệ lần cuối' },
                         { id: 'engagementActions', label: 'Engagement Actions' }
                       ].map(col => (
                         <label key={col.id} className="flex items-center gap-2 px-2 py-1.5 hover:bg-slate-50 rounded-lg cursor-pointer">
                           <input 
                             type="checkbox" 
                             checked={visibleCols[col.id as keyof typeof visibleCols]}
                             onChange={(e) => setVisibleCols(prev => ({ ...prev, [col.id]: e.target.checked }))}
                             className="w-3.5 h-3.5 text-indigo-500 rounded border-slate-300 focus:ring-indigo-500" 
                           />
                           <span className="text-[11px] font-medium text-slate-700">{col.label}</span>
                         </label>
                       ))}
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4">
          {Object.entries(TIER_CONFIG).reverse().map(([tier, cfg]) => {
            const count = deals.filter(d => d.tier === tier).length;
            return (
              <div key={tier} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between group hover:border-indigo-300 transition-all">
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{tier} Partners</div>
                  <div className="text-xl font-black text-slate-800">{count}</div>
                </div>
                <div className={`w-10 h-10 rounded-xl ${cfg.bg} ${cfg.color} flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform`}>
                  {cfg.icon}
                </div>
              </div>
            );
          })}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold">
              <tr>
                <th className="px-6 py-3 border-r border-slate-100">Partner Details</th>
                {visibleCols.productFocus && <th className="px-6 py-3 border-r border-slate-100">Product Focus</th>}
                {visibleCols.velocityBlocks && <th className="px-6 py-3 border-r border-slate-100">Velocity Blocks</th>}
                {visibleCols.tierStats && <th className="px-6 py-3 border-r border-slate-100">Tier & Stats</th>}
                {visibleCols.leadSourceDetails && <th className="px-6 py-3 border-r border-slate-100">Lead Source Details</th>}
                {visibleCols.training && <th className="px-6 py-3 border-r border-slate-100">Training & Certs</th>}
                {visibleCols.referral && <th className="px-6 py-3 border-r border-slate-100">Referral Flow</th>}
                {visibleCols.status && <th className="px-6 py-3 border-r border-slate-100">Status</th>}
                {visibleCols.followUp && <th className="px-6 py-3 border-r border-slate-100">Follow-up</th>}
                {visibleCols.lastContact && <th 
                  className="px-6 py-3 border-r border-slate-100 cursor-pointer hover:bg-slate-100 transition-colors group"
                  onClick={() => setSortDateToggle(prev => prev === 'asc' ? 'desc' : (prev === 'desc' ? null : 'asc'))}
                >
                  <div className="flex items-center gap-1">
                    Liên hệ lần cuối
                    <div className="flex flex-col opacity-30 group-hover:opacity-100">
                      <div className={`w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-b-[4px] mb-0.5 ${sortDateToggle === 'asc' ? 'border-b-indigo-500' : 'border-b-slate-400'}`}></div>
                      <div className={`w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-t-[4px] ${sortDateToggle === 'desc' ? 'border-t-indigo-500' : 'border-t-slate-400'}`}></div>
                    </div>
                  </div>
                </th>}
                {visibleCols.engagementActions && <th className="px-6 py-3">Engagement Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDeals.map((deal) => (
                <tr key={deal.id} className="hover:bg-indigo-50/20 transition-colors group">
                  <td className="px-6 py-4 border-r border-slate-100">
                    <div className="flex items-center gap-2">
                       <div className="font-bold text-slate-800">{deal.business}</div>
                       <TierBadge tier={deal.tier} />
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium">{deal.sector} • {deal.source}</div>
                  </td>
                  {visibleCols.productFocus && <td className="px-6 py-4 border-r border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg group-hover:scale-110 transition-transform">
                        <Smartphone size={14} />
                      </div>
                      <div className="text-[10px] font-bold text-slate-700">{deal.productFocus}</div>
                    </div>
                  </td>}
                  {visibleCols.velocityBlocks && <td className="px-6 py-4 border-r border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-black text-indigo-600">{deal.activeVelocityBlocks}</div>
                      <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-tight">Khối<br/>Hoạt động</div>
                    </div>
                  </td>}
                  {visibleCols.tierStats && <td className="px-6 py-4 border-r border-slate-100">
                    <div className="flex flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-[10px] font-black text-slate-800">Vol: {deal.salesVolume}</div>
                        <div className="text-[8px] font-black text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100 uppercase">
                          {TIER_CONFIG[deal.tier as keyof typeof TIER_CONFIG]?.rate}
                        </div>
                      </div>
                    </div>
                  </td>}
                  {visibleCols.leadSourceDetails && <td className="px-6 py-4 border-r border-slate-100 italic">
                    <div className="text-[10px] text-slate-500 font-medium whitespace-normal max-w-[200px]">
                      {deal.leadSourceDetails || 'Không có chi tiết'}
                    </div>
                  </td>}
                  {visibleCols.training && <td className="px-6 py-4 border-r border-slate-100 font-sans">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${deal.training === 'Hoàn thành' ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                        <span className="text-[10px] font-bold text-slate-700">{deal.training}</span>
                      </div>
                      <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest">
                        {deal.training === 'Hoàn thành' ? 'Trợ lý TR90' : 'Đang học'}
                      </div>
                    </div>
                  </td>}
                  {visibleCols.referral && <td className="px-6 py-4 border-r border-slate-100">
                    <div className="flex items-center gap-4">
                       <div className="flex-1 min-w-[100px]">
                          <div className="flex justify-between items-center mb-1">
                             <span className="text-[9px] text-slate-400 font-bold uppercase">Khách: {deal.referralCount}</span>
                             <span className="text-[9px] text-emerald-500 font-bold">{deal.referralConv} C.Đổi</span>
                          </div>
                          <div className="flex gap-0.5 h-3">
                             {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                               <div key={i} className="flex-1 bg-indigo-100 rounded-t-sm relative">
                                  <div className="absolute bottom-0 left-0 right-0 bg-indigo-400 rounded-t-sm" style={{ height: `${h}%` }}></div>
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>
                  </td>}
                  {visibleCols.status && <td className="px-6 py-4 border-r border-slate-100">
                     <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tight ${stages[deal.stage] || 'bg-slate-100 text-slate-500'}`}>
                      {deal.stage}
                     </span>
                  </td>}
                  {visibleCols.followUp && <td className="px-6 py-4 border-r border-slate-100">
                    <div className="flex items-center justify-center">
                       <button 
                        onClick={() => {
                          setDeals(deals.map(d => d.id === deal.id ? { ...d, followUpRequired: !d.followUpRequired } : d));
                        }}
                        className={`w-10 h-5 rounded-full relative transition-colors duration-200 shadow-inner ${deal.followUpRequired ? 'bg-rose-500' : 'bg-slate-200'}`}
                      >
                        <motion.div 
                          animate={{ x: deal.followUpRequired ? 22 : 2 }}
                          className="absolute top-1 left-0 w-3 h-3 bg-white rounded-full shadow-md"
                        />
                      </button>
                    </div>
                  </td>}
                  {visibleCols.lastContact && <td className="px-6 py-4 border-r border-slate-100">
                     <span className="text-[10px] font-bold text-slate-700 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100 uppercase tracking-wide">
                       {deal.lastContactedDate}
                     </span>
                  </td>}
                  {visibleCols.engagementActions && <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       {deal.training !== 'Hoàn thành' && (
                         <button className="p-2 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-100 transition-colors" title="Gửi Module Đào tạo">
                           <BookOpen size={14} />
                         </button>
                       )}
                       <button className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors" title="Đồng bộ Tài sản Số">
                         <RefreshCw size={14} />
                       </button>
                       <button className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors" title="Lên lịch Gọi Đánh giá">
                         <Calendar size={14} />
                       </button>
                    </div>
                  </td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl p-8 shadow-lg text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-5"><RefreshCw size={120} /></div>
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-lg font-bold text-blue-400 flex items-center gap-2">
            <RefreshCw size={20}/> Logic Phân đoạn Đối tác
          </h3>
          {commLog.length > 0 && (
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 max-w-xs">
              <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                <Mail size={12} /> Thông báo gần đây
              </div>
              <div className="space-y-2">
                {commLog.map(log => (
                  <div key={log.id} className="text-[9px] text-slate-400 border-l border-slate-700 pl-2">
                    <div className="flex justify-between font-bold text-slate-300">
                      <span>{log.type === 'email' ? 'Gửi Đối tác' : 'Gửi Sales'}</span>
                      <span>{log.timestamp}</span>
                    </div>
                    <div className="truncate font-medium text-slate-200">{log.subject}</div>
                    <div className="text-[8px] text-indigo-400 italic mt-0.5">{(log as any).details}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
           <div className="space-y-3">
             <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Hệ thống Phân hạng</div>
             <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
               <div className="text-xs font-bold text-slate-200 mb-2 flex items-center gap-2"><Award size={14} className="text-amber-500"/> Tự động Thăng hạng</div>
               <p className="text-[10px] text-slate-400 leading-relaxed">Hệ thống đối chiếu khối lượng CV hàng tháng với tiêu chuẩn toàn cầu Nu Skin để tự động nâng hạng và mở khóa tỷ lệ hoa hồng cao hơn.</p>
             </div>
           </div>
           
           <div className="space-y-3">
             <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Kiểm tra Tuân thủ</div>
             <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 border-l-4 border-l-orange-500">
               <div className="text-xs font-bold text-slate-200 mb-2 flex items-center gap-2"><BookOpen size={14} className="text-orange-500"/> Xác thực Đào tạo</div>
               <p className="text-[10px] text-slate-400 leading-relaxed">Hoa hồng bị tạm giữ cho đến khi đối tác hoàn thành chứng chỉ 'Chuyên gia TR90'. Lead từ đối tác chưa chứng nhận sẽ chuyển cho nội bộ.</p>
             </div>
           </div>

           <div className="space-y-3">
             <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">ROI Giới thiệu</div>
             <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
               <div className="text-xs font-bold text-slate-200 mb-2 flex items-center gap-2"><LineChartIcon size={14} className="text-emerald-500"/> Ghi nhận Hiệu suất</div>
               <p className="text-[10px] text-slate-400 leading-relaxed">Cookie Tracking độc nhất + deep link đảm bảo mỗi referral B2B được map chính xác về ID đối tác để tính khối velocity.</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const SupportChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'support', text: 'Xin chào! Hỗ trợ Đối tác Nu Skin đây. Chúng tôi có thể giúp gì cho bạn hôm nay?', time: '10:00 AM' }
  ]);
  const [input, setInput] = useState('');

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const newMsgs = [...messages, { role: 'user', text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }];
    setMessages(newMsgs);
    setInput('');

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'support', 
        text: 'Checking your tracking links now... One moment.', 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[400px]"
          >
            <div className="bg-indigo-600 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold text-sm">Hỗ trợ Đối tác</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                <ArrowRight className="rotate-90" size={16} />
              </button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
              {messages.map((m, i) => (
                <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-xs font-medium shadow-sm ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'}`}>
                    {m.text}
                  </div>
                  <span className="text-[8px] text-slate-400 mt-1 font-bold">{m.time}</span>
                </div>
              ))}
            </div>

            <form onSubmit={send} className="p-3 bg-white border-t border-slate-100 flex gap-2">
              <input 
                type="text" 
                value={input} 
                onChange={e => setInput(e.target.value)}
                placeholder="Nhập tin nhắn của bạn..." 
                className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <button type="submit" className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 transition-colors">
                <ArrowRight size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-indigo-600 rounded-full shadow-lg shadow-indigo-600/30 flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all"
      >
        <Megaphone size={24} />
      </button>
    </div>
  );
};

const GamificationCenter = () => {
  const [metric, setMetric] = useState<'points' | 'referrals' | 'volume'>('points');
  const [showPersonalRank, setShowPersonalRank] = useState(false);
  const [tierFilter, setTierFilter] = useState<string | null>(null);
  const [showColSettings, setShowColSettings] = useState(false);
  const [columns, setColumns] = useState({
    tier: true,
    joinDate: false,
    conversion: false,
    statusInfo: true,
  });

  const badges = [
    { name: 'Mốc Doanh số 500M', icon: <PenTool size={14} />, status: 'Đã mở khóa', date: 'Th10 2023', color: 'bg-indigo-500' },
    { name: 'Chuyên gia Thu Lead', icon: <Users size={14} />, status: 'Đã mở khóa', date: 'Th1 2024', color: 'bg-emerald-500' },
    { name: 'Doanh số 1 Tỷ', icon: <LineChartIcon size={14} />, status: 'Đã khóa', date: 'N/A', color: 'bg-slate-400' },
    { name: 'Ngôi sao Chuyển đổi', icon: <Zap size={14} />, status: 'Đã mở khóa', date: 'Th12 2023', color: 'bg-amber-500' }
  ];

  const milestones = [
    { label: 'Tiến trình lên Platinum', current: 840, target: 1500, units: 'điểm' },
    { label: 'Top 10 Thu Lead', current: 145, target: 200, units: 'lead mới' }
  ];

  const leaderboardData = {
    points: [
      { rank: 1, name: 'Elite Fit D1', score: '2,450', change: '+2', tier: 'Platinum' },
      { rank: 2, name: 'Sieu Spa Wellness', score: '1,980', change: '+1', tier: 'Platinum' },
      { rank: 3, name: 'Phòng Khám Đống Đa', score: '1,520', change: '-1', tier: 'Gold' },
      { rank: 4, name: 'Yoga Plus Center', score: '1,245', change: '0', tier: 'Silver' },
      { rank: 14, name: 'Doanh nghiệp của Bạn (Bạn)', score: '840', change: '+3', tier: 'Gold', current: true }
    ],
    referrals: [
      { rank: 1, name: 'Elite Fit D1', score: '450', change: '0', tier: 'Platinum' },
      { rank: 2, name: 'Phòng Khám Đống Đa', score: '380', change: '+2', tier: 'Gold' },
      { rank: 3, name: 'Sieu Spa Wellness', score: '320', change: '-1', tier: 'Platinum' },
      { rank: 4, name: 'Yoga Plus Center', score: '210', change: '+1', tier: 'Silver' },
      { rank: 8, name: 'Doanh nghiệp của Bạn (Bạn)', score: '145', change: '+4', tier: 'Gold', current: true }
    ],
    volume: [
      { rank: 1, name: 'Sieu Spa Wellness', score: '850M', change: '+1', tier: 'Platinum' },
      { rank: 2, name: 'Elite Fit D1', score: '720M', change: '-1', tier: 'Platinum' },
      { rank: 3, name: 'Phòng Khám Đống Đa', score: '540M', change: '0', tier: 'Gold' },
      { rank: 4, name: 'Yoga Plus Center', score: '320M', change: '+2', tier: 'Silver' },
      { rank: 12, name: 'Doanh nghiệp của Bạn (Bạn)', score: '145M', change: '+2', tier: 'Gold', current: true }
    ]
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Award size={18} className="text-amber-500" /> Huy hiệu Thành tích Nu Skin
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {badges.map((badge, i) => (
              <div key={i} className={`p-4 rounded-2xl border transition-all ${badge.status === 'Đã mở khóa' ? 'bg-slate-50 border-slate-200 shadow-sm' : 'bg-slate-50/50 border-slate-200 border-dashed opacity-50 grayscale'}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white mb-3 shadow-md ${badge.color}`}>
                  {badge.icon}
                </div>
                <div className="text-xs font-bold text-slate-800">{badge.name}</div>
                <div className="text-[10px] font-bold text-slate-400 mt-0.5">
                  {badge.status === 'Đã mở khóa' ? `Đã đạt ${badge.date}` : 'Chưa mở khóa'}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Activity size={18} className="text-indigo-600" /> Theo dõi Tiến độ
          </h3>
          <div className="space-y-6">
            {milestones.map((ms, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-end">
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{ms.label}</div>
                  <div className="text-[11px] font-black text-slate-800">
                    <span className="text-indigo-600">{ms.current}</span> / {ms.target} {ms.units}
                  </div>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-0.5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(ms.current / ms.target) * 100}%` }}
                    className="h-full bg-indigo-600 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.3)]"
                  />
                </div>
              </div>
            ))}
            <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-100 italic text-[10px] text-amber-700 font-bold leading-relaxed flex items-start gap-2">
              <Zap size={14} className="shrink-0" />
              "Đạt được mục tiêu Thưởng hàng tháng sẽ giúp tăng +2.5% tỷ lệ hoa hồng trong 30 ngày tiếp theo!"
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl p-6 shadow-lg text-white ring-1 ring-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2">
              <Activity size={18} /> Bảng xếp hạng Toàn cầu Nu Skin
            </h3>
            <p className="text-[10px] text-slate-500 font-medium">Bảng xếp hạng hiệu suất thời gian thực trong mạng lưới B2B.</p>
            <div className="flex gap-2 flex-wrap items-center mt-2 bg-slate-800/80 p-1 rounded-xl border border-slate-700/50">
               <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest px-2">Xếp hạng theo:</span>
               {[
                 { id: 'points', label: 'Điểm Hạng' },
                 { id: 'referrals', label: 'Thu Lead (Giới thiệu)' },
                 { id: 'volume', label: 'Doanh số Vol' }
               ].map(m => (
                 <button 
                  key={m.id}
                  onClick={() => setMetric(m.id as any)}
                  className={`text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg transition-all ${metric === m.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'}`}
                 >
                   {m.label}
                 </button>
               ))}
               
               <div className="flex-1 min-w-[20px]"></div>
               
               <div className="relative">
                 <button 
                   onClick={() => setShowColSettings(!showColSettings)} 
                   className="text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
                 >
                   Settings Cột
                 </button>
                 
                 <AnimatePresence>
                   {showColSettings && (
                     <motion.div
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: 10 }}
                       className="absolute right-0 top-[calc(100%+8px)] bg-slate-800 border border-slate-700 rounded-xl shadow-xl w-48 p-3 z-50 text-[10px]"
                     >
                       <div className="font-bold text-slate-300 mb-2 uppercase tracking-widest text-[8px] border-b border-slate-700 pb-2">Tùy chỉnh Cột Hiển thị</div>
                       <div className="space-y-2">
                         <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:text-white">
                           <input type="checkbox" checked={columns.tier} onChange={(e) => setColumns({...columns, tier: e.target.checked})} className="rounded bg-slate-900 border-slate-600 text-indigo-500 focus:ring-offset-slate-800" />
                           Hạng Đối Tác
                         </label>
                         <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:text-white">
                           <input type="checkbox" checked={columns.joinDate} onChange={(e) => setColumns({...columns, joinDate: e.target.checked})} className="rounded bg-slate-900 border-slate-600 text-indigo-500 focus:ring-offset-slate-800" />
                           Ngày Tham Gia
                         </label>
                         <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:text-white">
                           <input type="checkbox" checked={columns.conversion} onChange={(e) => setColumns({...columns, conversion: e.target.checked})} className="rounded bg-slate-900 border-slate-600 text-indigo-500 focus:ring-offset-slate-800" />
                           Tỉ lệ Chuyển đổi
                         </label>
                         <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:text-white">
                           <input type="checkbox" checked={columns.statusInfo} onChange={(e) => setColumns({...columns, statusInfo: e.target.checked})} className="rounded bg-slate-900 border-slate-600 text-indigo-500 focus:ring-offset-slate-800" />
                           Trạng Thái Hoạt Động
                         </label>
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-700 flex flex-col items-end">
                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Xếp hạng của Bạn</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-emerald-400">#{leaderboardData[metric].find(p => p.current)?.rank}</span>
                  <span className="text-[9px] font-bold text-emerald-600">Toàn cầu</span>
                </div>
             </div>
             <div className="hidden sm:block">
               <PartnerTierLegend onTierClick={setTierFilter} activeTierFilter={tierFilter} />
             </div>
          </div>
        </div>

        <div className="space-y-2 relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-800 pointer-events-none opacity-50" />
          
          {leaderboardData[metric].filter(p => !tierFilter || p.tier === tierFilter).map((p, i) => (
            <motion.div 
              key={`${metric}-${p.name}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`group flex items-center justify-between p-3 rounded-2xl border transition-all relative overflow-visible cursor-help ${p.current ? 'bg-indigo-600/20 border-indigo-500/50 shadow-[0_0_20px_rgba(79,70,229,0.2)]' : 'border-slate-800 hover:border-slate-700 bg-slate-800/30'}`}
            >
              {/* Tooltip */}
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-700 p-3 rounded-xl text-white left-1/2 bottom-[calc(100%+10px)] -translate-x-1/2 w-48 shadow-2xl z-50 pointer-events-none flex flex-col gap-2">
                 <div className="text-[10px] font-black uppercase text-indigo-400 border-b border-slate-800 pb-1 mb-1">Chi tiết Đối tác</div>
                 <div className="flex justify-between items-center text-[9px]"><span className="text-slate-400">Tham gia:</span><span className="font-bold">Tháng {Math.max(1, 12 - p.rank)}/2023</span></div>
                 <div className="flex justify-between items-center text-[9px]"><span className="text-slate-400">Tỉ lệ chuyển đổi:</span><span className="font-bold text-emerald-400">{(12 + p.rank * 1.5).toFixed(1)}%</span></div>
                 <div className="flex justify-between items-center text-[9px]"><span className="text-slate-400">Chứng nhận:</span><span className="font-bold text-amber-400">TR90 Master</span></div>
                 <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-t-[6px] border-l-transparent border-r-transparent border-t-slate-700"></div>
              </div>

              {p.current && <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />}
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="flex items-center justify-center">
                  {p.rank <= 3 ? (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${p.rank === 1 ? 'bg-amber-400/20 text-amber-400 ring-2 ring-amber-400/50' : p.rank === 2 ? 'bg-slate-300/20 text-slate-300 ring-2 ring-slate-300/50' : 'bg-orange-400/20 text-orange-400 ring-2 ring-orange-400/50'}`}>
                      {p.rank}
                    </div>
                  ) : (
                    <div className={`w-8 h-8 flex items-center justify-center text-xs font-bold text-slate-500`}>
                      {p.rank}
                    </div>
                  )}
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className={`text-[12px] font-bold ${p.current ? 'text-white' : 'text-slate-200'}`}>{p.name}</span>
                    {p.current && (
                      <span className="text-[7px] font-black bg-indigo-500 text-white px-1.5 py-0.5 rounded-full uppercase tracking-tighter">You</span>
                    )}
                  </div>
                  {(columns.tier || columns.statusInfo) && (
                    <div className="flex items-center gap-2 mt-1">
                      {columns.tier && <TierBadge tier={p.tier} size="sm" />}
                      {columns.statusInfo && <span className="text-[8px] font-medium text-slate-500 uppercase tracking-widest">{p.rank <= 3 ? 'Hoạt động Tốt' : 'Ngôi sao Mới'}</span>}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-6 relative z-10">
                {columns.joinDate && (
                  <div className="text-right hidden md:block">
                    <div className={`text-[10px] font-black ${p.current ? 'text-white' : 'text-slate-300'}`}>Th.{Math.max(1, 12 - p.rank)}/2023</div>
                    <div className="text-[7px] text-slate-500 font-black uppercase tracking-widest">Tham gia</div>
                  </div>
                )}
                
                {columns.conversion && (
                  <div className="text-right hidden md:block">
                    <div className={`text-[10px] font-black ${p.current ? 'text-white' : 'text-emerald-400'}`}>{(12 + p.rank * 1.5).toFixed(1)}%</div>
                    <div className="text-[7px] text-slate-500 font-black uppercase tracking-widest">Chuyển đổi</div>
                  </div>
                )}
                
                <div className="text-right">
                  <div className={`text-sm font-mono font-black ${p.current ? 'text-white' : 'text-indigo-400'}`}>{p.score}</div>
                  <div className="text-[7px] text-slate-500 font-black uppercase tracking-widest">{metric === 'volume' ? 'Doanh số' : metric === 'referrals' ? 'Giới thiệu' : 'Điểm Hạng'}</div>
                </div>
                
                <div className="w-8 flex flex-col items-center justify-center">
                   {p.change !== '0' ? (
                     <div className={`flex flex-col items-center ${p.change.includes('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                       <ArrowRight size={12} className={`${p.change.includes('+') ? '-rotate-90' : 'rotate-90'} mb-0.5`} />
                       <span className="text-[9px] font-black">{p.change}</span>
                     </div>
                   ) : (
                     <div className="text-slate-600 text-[10px] font-bold">—</div>
                   )}
                </div>

                <div className="w-8 flex items-center justify-center border-l border-slate-700 pl-4 h-8">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      // simulate share opening
                    }}
                    className={`p-1.5 rounded-lg transition-colors shadow-sm ${p.current ? 'bg-indigo-500/30 text-white hover:bg-indigo-500/50 border border-indigo-500/50' : 'bg-slate-700/30 text-slate-400 hover:bg-slate-700/80 hover:text-white border border-slate-700/50'}`}
                    title="Chia sẻ tiến độ"
                  >
                    <Share2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 flex items-center justify-between p-4 bg-indigo-600/10 rounded-2xl border border-indigo-500/20">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-indigo-400 ring-4 ring-indigo-500/10">
                 <Zap size={20} />
              </div>
              <div>
                <div className="text-[11px] text-white font-bold">Bạn lọt Top 15%</div>
                <div className="text-[9px] text-indigo-300 font-medium tracking-tight">Chỉ còn 660 điểm để thăng hạng Platinum Elite!</div>
              </div>
            </div>
            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-indigo-600/20 transition-all active:scale-95">
              Tăng hạng
            </button>
        </div>
      </div>
    </div>
  );
};


const PartnerTrainingSimulator = () => {
  const modules = [
    { id: 1, title: 'Hiểu sâu Sản phẩm TR90', category: 'Kiến thức Sản phẩm', progress: 100, lessons: 12, time: '2.5h' },
    { id: 2, title: 'Bán hàng Xã hội cho Spa', category: 'Kỹ năng Bán hàng', progress: 65, lessons: 8, time: '1.5h' },
    { id: 3, title: 'Sử dụng CRM & Quà tặng', category: 'Sử dụng Hệ thống', progress: 40, lessons: 6, time: '1.0h' },
    { id: 4, title: 'Quy định Tuân thủ Khu vực 101', category: 'Pháp lý', progress: 0, lessons: 4, time: '45m' },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <BookOpen size={20} className="text-blue-500" /> Cổng Thông tin & Đào tạo
        </h3>
        <div className="text-[10px] font-bold text-slate-400 uppercase bg-slate-50 px-2 py-1 rounded border border-slate-200">
          Tổng quát: Hoàn thành 52%
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map((m) => (
          <div key={m.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all group cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <div className="bg-blue-100 text-blue-600 p-2 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <Play size={16} />
              </div>
              <span className="text-[9px] font-black uppercase text-slate-400 group-hover:text-blue-500 tracking-wider">{m.category}</span>
            </div>
            <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors mb-1">{m.title}</h4>
            <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium mb-3">
              <span>{m.lessons} Bài học</span>
              <span>{m.time} Tổng TG</span>
            </div>
            <div className="space-y-1">
               <div className="flex justify-between text-[10px] font-bold text-slate-600">
                  <span>Tiến độ</span>
                  <span>{m.progress}%</span>
               </div>
               <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${m.progress}%` }}
                    className={`h-full rounded-full ${m.progress === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                  />
               </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
               <Award size={20} />
            </div>
            <div>
               <div className="text-[11px] font-bold text-slate-800">Chứng chỉ Tiếp theo: Chuyên gia TR90</div>
               <div className="text-[9px] text-slate-500 font-medium">Mở khóa khi hoàn thành 100% 3 học phần đầu</div>
            </div>
         </div>
         <button className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">Tiếp tục Đào tạo</button>
      </div>
    </div>
  );
};

const CampaignBuilder = () => {
  const [campaignName, setCampaignName] = useState('');
  const [goal, setGoal] = useState('');
  const [offer, setOffer] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [isGenerated, setIsGenerated] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [enableUtm, setEnableUtm] = useState(false);
  const [utmSource, setUtmSource] = useState('facebook');
  const [utmMedium, setUtmMedium] = useState('social');
  const [utmCampaign, setUtmCampaign] = useState('');

  const validateAndGenerate = () => {
    const specialChars = /[!@#$%^&*(),.?":{}|<>]/;
    
    if (campaignName.length < 3) {
      setError('Tên chiến dịch phải có ít nhất 3 ký tự.');
      return;
    }
    
    if (customSlug && (customSlug.length < 3 || customSlug.length > 20)) {
      setError('Đường dẫn tùy chỉnh phải từ 3 đến 20 ký tự.');
      return;
    }

    if (specialChars.test(campaignName) || specialChars.test(customSlug)) {
      setError('Không được sử dụng ký tự đặc biệt (chỉ dùng _ hoặc -).');
      return;
    }

    setError('');
    
    // Generate Unique Tracking URL
    const partnerId = 'P772'; // Mock Partner ID
    const slug = customSlug || campaignName.toLowerCase().replace(/\s/g, '_');
    const uniqueHash = Math.random().toString(36).substr(2, 6).toUpperCase();
    let url = `nuskin.io/ref/${partnerId}/${slug}/${uniqueHash}`;
    
    if (enableUtm) {
      const params = new URLSearchParams();
      if (utmSource) params.append('utm_source', utmSource);
      if (utmMedium) params.append('utm_medium', utmMedium);
      params.append('utm_campaign', utmCampaign || slug);
      url += `?${params.toString()}`;
    }
    
    setGeneratedUrl(url);
    setIsGenerated(true);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <Megaphone size={20} className="text-indigo-600" /> Thiết kế Chiến dịch
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tên chiến dịch</label>
              <input 
                type="text" 
                placeholder="e.g., Spring Expo"
                value={campaignName}
                onChange={e => {
                  setCampaignName(e.target.value);
                  if (error) setError('');
                }}
                className={`w-full bg-slate-50 border ${error.includes('Chiến dịch') ? 'border-rose-300 ring-2 ring-rose-50' : 'border-slate-200'} rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all`}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Đường dẫn (Không bắt buộc)</label>
              <input 
                type="text" 
                placeholder="e.g., vip-fitness"
                value={customSlug}
                onChange={e => setCustomSlug(e.target.value)}
                className={`w-full bg-slate-50 border ${error.includes('Đường dẫn') ? 'border-rose-300 ring-2 ring-rose-50' : 'border-slate-200'} rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all`}
              />
            </div>
          </div>
          {error && <p className="text-[10px] font-bold text-rose-500">{error}</p>}
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mục tiêu Hàng tháng</label>
              <input 
                type="text" 
                placeholder="e.g., 50 Leads"
                value={goal}
                onChange={e => setGoal(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hạng Thưởng</label>
              <div className="space-y-2">
                <div className="bg-amber-50 border border-amber-200 px-4 py-3 rounded-xl text-xs font-bold text-amber-700 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award size={14} /> Gold ({TIER_CONFIG['Gold'].rate})
                  </div>
                  <span className="text-[9px] font-black text-amber-600 bg-white px-1.5 py-0.5 rounded border border-amber-200 uppercase">Đang chạy</span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Chi tiết Ưu đãi</label>
            <textarea 
              placeholder="Mô tả (e.g., Giảm 10% TR90 cho người được giới thiệu)" 
              value={offer}
              onChange={e => setOffer(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all min-h-[80px]"
            />
          </div>

          <div className="pt-2 border-t border-slate-100">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className="relative">
                <input type="checkbox" className="sr-only" checked={enableUtm} onChange={(e) => setEnableUtm(e.target.checked)} />
                <div className={`block w-10 h-6 rounded-full transition-colors ${enableUtm ? 'bg-gold-500' : 'bg-slate-200'}`}></div>
                <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${enableUtm ? 'translate-x-4' : ''}`}></div>
              </div>
              <span className="text-sm font-bold text-slate-700 group-hover:text-gold-600 transition-colors">Tích hợp Google Analytics (UTM Parameters)</span>
            </label>

            <AnimatePresence>
              {enableUtm && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: 'auto', opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">UTM Source</label>
                      <input 
                        type="text" 
                        placeholder="e.g., facebook"
                        value={utmSource}
                        onChange={e => setUtmSource(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">UTM Medium</label>
                      <input 
                        type="text" 
                        placeholder="e.g., social"
                        value={utmMedium}
                        onChange={e => setUtmMedium(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">UTM Campaign</label>
                      <input 
                        type="text" 
                        placeholder="e.g., spring_sale"
                        value={utmCampaign}
                        onChange={e => setUtmCampaign(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <button 
          onClick={validateAndGenerate}
          disabled={!campaignName || !goal}
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:opacity-50 disabled:grayscale"
        >
          Tạo Link Theo dõi
        </button>
      </div>

      <div className="space-y-6">
        <AnimatePresence mode="wait">
          {isGenerated && !showAnalytics && (
            <motion.div 
              key="link-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-slate-200 p-8 rounded-2xl text-slate-800 shadow-luxury relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12"><Link size={80} /></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <Check size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold">Tài sản Chiến dịch Sẵn sàng</h4>
                    <p className="text-[10px] text-indigo-300 font-medium uppercase tracking-wider">Thành công: Đã xác thực tham số</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                    <div className="flex justify-between items-center mb-2">
                       <div className="text-[9px] font-black uppercase text-indigo-300">Link Giới thiệu Trực tiếp</div>
                       <div className="flex items-center gap-1.5">
                         <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                         <span className="text-[8px] font-bold text-emerald-400 uppercase">Đang chạy</span>
                       </div>
                    </div>
                    <div className="font-mono text-[11px] break-all selection:bg-indigo-500 bg-black/20 p-3 rounded-lg border border-white/5">
                      {generatedUrl}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={copyToClipboard}
                      className={`${copied ? 'bg-emerald-500 text-white' : 'bg-white text-indigo-900'} py-4 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95`}
                    >
                      {copied ? <Check size={14} /> : <ClipboardCopy size={14} />} {copied ? 'Đã sao chép' : 'Sao chép Link'}
                    </button>
                    <button 
                      onClick={() => setShowAnalytics(true)}
                      className="bg-white text-indigo-900 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                      <BarChart3 size={14} /> Xem Insights
                    </button>
                    <button 
                      onClick={() => { setIsGenerated(false); setShowAnalytics(false); setCampaignName(''); setGoal(''); setOffer(''); setCustomSlug(''); }}
                      className="col-span-2 bg-indigo-700/50 hover:bg-indigo-600/50 text-white py-4 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                    >
                      <RefreshCw size={14} /> Đi tới tạo Chiến dịch Mới
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {showAnalytics && (
            <motion.div
              key="analytics-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6"
            >
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                  <BarChart3 size={16} className="text-indigo-600" /> {campaignName} Insights
                </h4>
                <button 
                  onClick={() => setShowAnalytics(false)}
                  className="text-[10px] font-black text-slate-400 uppercase hover:text-indigo-600 px-3 py-1 bg-slate-100 rounded-lg"
                >
                  Close
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-[8px] font-black text-slate-400 uppercase tracking-tighter mb-1">Total Clicks</div>
                  <div className="text-lg font-black text-indigo-600">842</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-[8px] font-black text-slate-400 uppercase tracking-tighter mb-1">Conversions</div>
                  <div className="text-lg font-black text-emerald-600">38</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Doanh thu Tạo ra</div>
                  <div className="text-lg font-black text-slate-800">$18,450</div>
                </div>
              </div>

              <div className="pt-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Performance Over Time (7D)</div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-indigo-500" />
                      <span className="text-[8px] font-bold text-slate-500 uppercase">Doanh thu</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span className="text-[8px] font-bold text-slate-500 uppercase">Conversions</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-blue-300" />
                      <span className="text-[8px] font-bold text-slate-500 uppercase">Clicks</span>
                    </div>
                  </div>
                </div>
                <div className="h-32 flex items-end justify-between gap-1.5 border-b border-slate-100 pb-2">
                  {[
                    { rev: 40, conv: 20, clicks: 60 },
                    { rev: 65, conv: 35, clicks: 75 },
                    { rev: 90, conv: 45, clicks: 95 },
                    { rev: 70, conv: 30, clicks: 80 },
                    { rev: 85, conv: 40, clicks: 85 },
                    { rev: 60, conv: 25, clicks: 70 },
                    { rev: 95, conv: 50, clicks: 100 },
                  ].map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col justify-end gap-0.5 group relative h-full">
                       <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${d.clicks}%` }}
                        className="w-full bg-blue-300/20 group-hover:bg-blue-300 transition-colors rounded-t-sm"
                       />
                       <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${d.conv}%` }}
                        className="w-full bg-emerald-400/30 group-hover:bg-emerald-400 transition-colors rounded-t-sm"
                       />
                       <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${d.rev}%` }}
                        className="w-full bg-indigo-500/20 group-hover:bg-indigo-500 transition-colors border-t border-indigo-400 rounded-t-sm"
                       />
                       <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-slate-900 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 w-24 shadow-xl pointer-events-none">
                         <div className="text-[7px] font-black text-indigo-400 uppercase mb-1">Ngày {i+1}</div>
                          <div className="text-[9px] font-bold text-white">Click: {d.clicks * 4}</div>
                          <div className="text-[9px] font-bold text-emerald-400">Chuyển đổi: {Math.floor(d.conv/2)}</div>
                          <div className="text-[9px] font-bold text-indigo-300">Doanh thu: ${(d.rev * 25).toLocaleString()}</div>
                       </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-[8px] font-black text-slate-400 uppercase tracking-tighter">
                  <span>Ngày 1</span>
                  <span>Ngày 4</span>
                  <span>Hôm nay</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm min-h-[160px] flex items-center justify-center">
          {!isGenerated && (
            <div className="space-y-3 text-center">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                <Link size={24} />
              </div>
              <p className="text-xs text-slate-400 font-medium font-sans">
                Không tìm thấy chiến dịch nào đang chạy. Tạo một link mới để bắt đầu theo dõi.
              </p>
            </div>
          )}
          {isGenerated && (
            <div className="text-left w-full space-y-4">
              <div className="flex items-center justify-between">
                <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Chiến dịch đang chạy</h5>
                <span className="text-[9px] font-bold text-slate-400">Đang hiển thị (2)</span>
              </div>
              <div className="space-y-3 overflow-y-auto max-h-[300px] pr-1">
                 {/* Generated Campaign */}
                <div className="flex flex-col p-4 bg-white border border-slate-200 rounded-2xl group hover:border-indigo-300 transition-all shadow-sm ring-1 ring-slate-100">
                  <div className="flex items-center justify-between mb-3 border-b border-slate-50 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold uppercase text-[10px]">
                        {campaignName[0]}
                      </div>
                      <div>
                        <div className="text-xs font-black text-slate-800">{campaignName}</div>
                        <div className="text-[9px] text-slate-400 font-medium">Mục tiêu: {goal} • <span className="text-emerald-500 font-bold uppercase">Mã Tracking</span></div>
                      </div>
                    </div>
                    <button 
                      onClick={() => setShowAnalytics(true)}
                      className="flex items-center gap-2 px-3 py-2 bg-indigo-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
                    >
                      <BarChart3 size={14} />
                      Xem chi tiết ROI
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-slate-50 p-2 rounded-lg text-center">
                      <div className="text-[7px] font-black text-slate-400 uppercase">Click</div>
                      <div className="text-[10px] font-bold text-slate-700">842</div>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-lg text-center">
                      <div className="text-[7px] font-black text-slate-400 uppercase">C.Đổi</div>
                      <div className="text-[10px] font-bold text-emerald-600">38</div>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-lg text-center">
                      <div className="text-[7px] font-black text-slate-400 uppercase">Doanh thu</div>
                      <div className="text-[10px] font-bold text-indigo-600">$18.4k</div>
                    </div>
                  </div>
                </div>
                
                {/* Historical Mock Campaign */}
                <div className="flex flex-col p-4 bg-slate-50/50 border border-slate-100 rounded-2xl group hover:border-slate-200 transition-all">
                  <div className="flex items-center justify-between mb-3 border-b border-slate-100/50 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold uppercase text-[10px]">
                        T
                      </div>
                      <div>
                        <div className="text-xs font-black text-slate-500">TR90 Winter Launch</div>
                        <div className="text-[9px] text-slate-400 font-medium">Hoàn thành T1/2024 • 150/150 Mục tiêu</div>
                      </div>
                    </div>
                    <button 
                      onClick={() => { setCampaignName('TR90 Winter Launch'); setGoal('150 Leads'); setShowAnalytics(true); }}
                      className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-500 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
                    >
                      <BarChart3 size={14} />
                      Chi tiết phân tích ROI
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                    <div className="bg-white p-2 rounded-lg text-center border border-slate-100">
                      <div className="text-[7px] font-black text-slate-400 uppercase">Click</div>
                      <div className="text-[10px] font-bold text-slate-700">3,102</div>
                    </div>
                    <div className="bg-white p-2 rounded-lg text-center border border-slate-100">
                      <div className="text-[7px] font-black text-slate-400 uppercase">C.Đổi</div>
                      <div className="text-[10px] font-bold text-emerald-600">145</div>
                    </div>
                    <div className="bg-white p-2 rounded-lg text-center border border-slate-100">
                      <div className="text-[7px] font-black text-slate-400 uppercase">Doanh thu</div>
                      <div className="text-[10px] font-bold text-indigo-600">$64.2k</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ZaloSupportWidget = () => {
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
      <div className="px-4 py-3 bg-[#0068FF] flex flex-col gap-3 text-white shadow-md z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden border border-white">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Zalo_Icon.svg/200px-Zalo_Icon.svg.png" className="w-6 h-6 object-cover" alt="Zalo" />
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#0068FF] rounded-full" />
            </div>
            <div>
              <div className="text-sm font-bold">Nu Skin B2B Support</div>
              <div className="text-[10px] text-white/80 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                Sẵn sàng hỗ trợ
              </div>
            </div>
          </div>
          <button className="text-white/80 hover:text-white transition-colors"><RefreshCw size={16} /></button>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://zalo.me"
            target="_blank"
            rel="noreferrer"
            className="flex-1 bg-white text-[#0068FF] text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors shadow-sm"
          >
            <MessageCircle size={14} />
            Chat trực tiếp qua ứng dụng Zalo
          </a>
        </div>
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
              className={`flex ${q.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                q.role === 'user' 
                  ? 'bg-[#e5efff] text-slate-800 border border-[#0068ff]/10 rounded-tr-sm' 
                  : 'bg-white border border-slate-200 text-slate-800 shadow-sm rounded-tl-sm'
              }`}>
                <div className="leading-relaxed whitespace-pre-wrap">{q.text}</div>
                <div className={`text-[10px] mt-1.5 ${q.role === 'user' ? 'text-indigo-400/80' : 'text-slate-400'} flex items-center gap-1`}>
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

const OnboardingFlow = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(1);
  const [isSending, setIsSending] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState('');

  const steps = [
    { title: 'Thiết lập Danh tính', icon: <Globe size={20} />, description: 'Đang cấu hình không gian làm việc của đối tác B2B và thông tin xác thực truy cập bằng ID an toàn.' },
    { title: 'Xác thực OTP', icon: <Shield size={20} />, description: 'Mã xác minh 4 số đã được gửi qua SMS/Email. Nhập mã để xác thực danh tính.' },
    { title: 'Ảnh Đại diện', icon: <ImagePlus size={20} />, description: 'Cá nhân hóa trải nghiệm đối tác của bạn bằng cách tải lên một bức ảnh đại diện chuyên nghiệp.' },
    { title: 'Chỉ định Đào tạo', icon: <BookOpen size={20} />, description: 'Chỉ định các học phần chứng nhận Nu Skin TR90 và Bán hàng Xã hội bắt buộc.' },
    { title: 'Chuỗi Email Chăm sóc', icon: <Mail size={20} />, description: 'Kích hoạt chuỗi email chào mừng tự động cho các khách hàng được bạn giới thiệu.' }
  ];

  const handleNext = () => {
    if (step === 2) {
      if (otp.join('') !== '1234') {
        setOtpError('Mã xác minh không hợp lệ. Vui lòng thử lại. (Gợi ý: 1234)');
        return;
      }
      setOtpError('');
      toast.success('OTP đã được xác minh thành công!', {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        theme: "colored",
      });
      setTimeout(() => {
        setStep(step + 1);
      }, 2000);
      return;
    }

    if (step < steps.length) {
      setStep(step + 1);
    } else {
      setIsSending(true);
      setTimeout(() => {
        setIsSending(false);
        setEmailSent(true);
        setTimeout(onComplete, 2000);
      }, 1500);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value !== '' && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 backdrop-blur-md p-6">
       <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-200"
       >
         <div className="h-2 w-full bg-slate-100">
            <motion.div 
              className="h-full bg-indigo-600" 
              initial={{ width: '0%' }}
              animate={{ width: `${(step / steps.length) * 100}%` }}
            />
         </div>
         
         <div className="p-10 text-center">
            <AnimatePresence mode="wait">
               {!emailSent ? (
                 <motion.div 
                   key={step}
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   className="space-y-6"
                 >
                   <div className="w-20 h-20 bg-indigo-50 border border-indigo-100 rounded-3xl flex items-center justify-center mx-auto text-indigo-600 shadow-sm">
                      {steps[step-1].icon}
                   </div>
                   <div className="space-y-2">
                     <h3 className="text-2xl font-black text-slate-800 tracking-tight">{steps[step-1].title}</h3>
                     <p className="text-slate-500 text-sm font-medium px-8">{steps[step-1].description}</p>
                   </div>

                   {step === 2 && (
                     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-4 flex flex-col items-center gap-3">
                       <div className="flex gap-3 justify-center">
                         {otp.map((digit, i) => (
                           <input
                             key={i}
                             id={`otp-${i}`}
                             type="text"
                             inputMode="numeric"
                             value={digit}
                             onChange={(e) => handleOtpChange(i, e.target.value.replace(/[^0-9]/g, ''))}
                             className="w-12 h-14 text-center text-xl font-black text-slate-800 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all"
                             maxLength={1}
                           />
                         ))}
                       </div>
                       {otpError && <p className="text-xs text-red-500 font-bold">{otpError}</p>}
                     </motion.div>
                   )}

                   {step === 3 && (
                     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-4 flex flex-col items-center gap-4">
                       <div className="relative group cursor-pointer">
                         <div className="w-24 h-24 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 overflow-hidden group-hover:border-indigo-500 transition-colors">
                           <User size={40} className="opacity-50" />
                         </div>
                         <div className="absolute inset-0 bg-slate-900/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <Camera size={24} className="text-white" />
                         </div>
                       </div>
                       <div className="text-center">
                         <button className="text-xs font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors">Chọn Ảnh Tuyệt Đẹp</button>
                         <p className="text-[10px] text-slate-400 mt-2 font-medium">Hoặc kéo thả ảnh vào đây</p>
                       </div>
                     </motion.div>
                   )}
                   
                   <div className="grid grid-cols-5 gap-2 py-4">
                      {steps.map((_, i) => (
                        <div key={i} className={`h-1.5 rounded-full ${i < step ? 'bg-indigo-600' : 'bg-slate-100'}`} />
                      ))}
                   </div>

                   <button 
                    onClick={handleNext}
                    disabled={isSending || (step === 2 && otp.join('').length < 4)}
                    className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed"
                   >
                     {step === steps.length ? 'Hoàn tất Thiết lập' : 'Tiếp tục Cài đặt'}
                     <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                   </button>
                 </motion.div>
               ) : (
                 <motion.div 
                   key="complete"
                   initial={{ opacity: 0, scale: 0.8 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="space-y-6 py-4"
                 >
                   <div className="w-20 h-20 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                      <Check size={40} strokeWidth={3} />
                   </div>
                   <div className="space-y-2">
                     <h3 className="text-2xl font-black text-slate-800">Cài đặt Thành công</h3>
                     <p className="text-slate-500 text-sm font-medium">Chuỗi email chào mừng đã được kích hoạt. Đang chuyển hướng bạn đến bảng xếp hạng...</p>
                   </div>
                 </motion.div>
               )}
            </AnimatePresence>
         </div>
       </motion.div>
    </div>
  );
};

const LeadNurturingSimulator = () => {
  const [selectedType, setSelectedType] = useState<'email' | 'sms'>('email');
  const [templates, setTemplates] = useState([
    { id: '1', type: 'email', name: 'Chuỗi Chào mừng #1', content: 'Xin chào {{name}}, chào mừng bạn đến với hành trình sức khỏe! Đây là hướng dẫn TR90 của bạn...', trigger: 'Ngay lập tức', delay: 0 },
    { id: '2', type: 'email', name: 'Giáo dục Sản phẩm', content: 'Bạn có biết rằng kiểm soát cân nặng là 80% từ dinh dưỡng? Khoa học Nu Skin...', trigger: 'Ngày 2', delay: 48 },
    { id: '3', type: 'sms', name: 'Tin nhắn Tương tác', content: 'Câu hỏi nhanh {{name}}: Bạn đã bắt đầu reset 7 ngày của TR90 chưa?', trigger: 'Ngày 5', delay: 120 },
  ]);

  const [activeTab, setActiveTab] = useState<'templates' | 'automation'>('templates');
  const [selectedCampaign, setSelectedCampaign] = useState('TR90 Summer Challenge');

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-slate-800 flex items-center gap-2 tracking-tight">
            <Mail size={20} className="text-indigo-600" /> Tự động Chăm sóc Lead
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-xs text-slate-500 font-medium whitespace-nowrap">Chiến dịch Mục tiêu:</p>
            <select 
              value={selectedCampaign}
              onChange={e => setSelectedCampaign(e.target.value)}
              className="bg-transparent text-xs font-bold text-indigo-600 border-none p-0 focus:ring-0 cursor-pointer hover:underline"
            >
              <option>TR90 Summer Challenge</option>
              <option>LumiSpa Special Event</option>
              <option>Spring Expo Preview</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab('templates')}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'templates' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'}`}
          >
            Mẫu tin nhắn
          </button>
          <button 
            onClick={() => setActiveTab('automation')}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'automation' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'}`}
          >
            Luồng Tự động 
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        {activeTab === 'templates' && (
          <div className="space-y-6">
            <div className="flex gap-4">
              <button 
                onClick={() => setSelectedType('email')}
                className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${selectedType === 'email' ? 'border-indigo-600 bg-indigo-50/30' : 'border-slate-100 hover:border-slate-200'}`}
              >
                <Mail className={selectedType === 'email' ? 'text-indigo-600' : 'text-slate-400'} size={24} />
                <span className="text-[10px] font-black uppercase tracking-widest">Mẫu Email</span>
              </button>
              <button 
                onClick={() => setSelectedType('sms')}
                className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${selectedType === 'sms' ? 'border-indigo-600 bg-indigo-50/30' : 'border-slate-100 hover:border-slate-200'}`}
              >
                <MessageSquare className={selectedType === 'sms' ? 'text-indigo-600' : 'text-slate-400'} size={24} />
                <span className="text-[10px] font-black uppercase tracking-widest">Mẫu SMS</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {templates.filter(t => t.type === selectedType).map((t, i) => (
                <div key={i} className="p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow group relative">
                   <div className="flex justify-between items-start mb-3">
                      <div className="text-xs font-bold text-slate-800">{t.name}</div>
                      <div className="text-[9px] font-black text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded uppercase">{t.trigger}</div>
                   </div>
                   <div className="text-xs text-slate-500 line-clamp-3 mb-4 leading-relaxed italic">
                     "{t.content}"
                   </div>
                   <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                        <Calendar size={12} /> Đợi {t.delay} giờ
                      </div>
                      <button className="text-[9px] font-black text-indigo-600 uppercase tracking-widest hover:underline">Sửa Nội dung</button>
                   </div>
                </div>
              ))}
              <button className="p-4 rounded-xl border border-dashed border-slate-300 flex flex-col items-center justify-center gap-2 text-slate-400 hover:text-indigo-600 hover:border-indigo-300 transition-all group">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50">
                  <PenTool size={20} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">Mẫu Mới</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'automation' && (
          <div className="space-y-8 py-4">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-sm space-y-4">
                <div className="flex flex-col items-center gap-4">
                  <div className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-100 flex items-center gap-2">
                    <Zap size={14} /> Kích hoạt: Tương tác quà tặng
                  </div>
                  <div className="w-0.5 h-8 bg-slate-200" />
                  
                  <div className="w-full bg-white border border-slate-200 p-4 rounded-2xl shadow-sm relative group hover:border-indigo-400 transition-all">
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-400">1</div>
                    <div className="flex items-center gap-3 mb-2">
                      <Mail className="text-indigo-500" size={16} />
                      <div className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Email: Chuỗi Chào mừng #1</div>
                    </div>
                    <div className="text-[9px] text-slate-500">Đợi: Ngay lập tức</div>
                  </div>

                  <div className="w-0.5 h-8 bg-slate-200" />

                  <div className="w-full bg-white border border-slate-200 p-4 rounded-2xl shadow-sm relative group hover:border-indigo-400 transition-all">
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-400">2</div>
                    <div className="flex items-center gap-3 mb-2">
                      <Mail className="text-indigo-500" size={16} />
                      <div className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Email: Giáo dục Sản phẩm</div>
                    </div>
                    <div className="text-[9px] text-slate-500">Đợi: 48 giờ</div>
                  </div>

                  <div className="w-0.5 h-8 bg-slate-200" />

                  <div className="w-full bg-white border border-slate-200 p-4 rounded-2xl shadow-sm relative group hover:border-indigo-400 transition-all">
                     <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-400">3</div>
                     <div className="flex items-center gap-3 mb-2">
                       <MessageSquare className="text-indigo-500" size={16} />
                       <div className="text-[10px] font-black text-slate-800 uppercase tracking-widest">SMS: Tin nhắn Tương tác</div>
                     </div>
                     <div className="text-[9px] text-slate-500">Đợi: 120 giờ</div>
                  </div>

                  <div className="w-0.5 h-8 bg-slate-200" />

                  <button className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-200 transition-all">
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-indigo-50 border-t border-indigo-100 flex items-center justify-between">
         <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-indigo-700">Chuỗi đang chạy cho {Number(1245).toLocaleString()} leads</span>
         </div>
         <button className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 hover:underline">Đồng bộ CRM B2B</button>
      </div>
    </div>
  );
};

const FloatingZaloChatWidget = () => {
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
            <div className="px-4 py-3 bg-[#0068FF] flex flex-col gap-3 text-white shadow-md z-10 cursor-pointer" onClick={() => setIsOpen(false)}>
              <div className="flex items-center justify-between">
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
              <div className="flex items-center justify-center">
                <a
                  href="https://zalo.me"
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-full bg-white text-[#0068FF] text-[10px] font-bold py-1.5 rounded-lg flex items-center justify-center gap-1.5 hover:bg-blue-50 transition-colors shadow-sm"
                >
                  <MessageCircle size={12} />
                  Mở ứng dụng Zalo
                </a>
              </div>
            </div>

            {/* Chat View */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-[#f4f5f7]">
              <div className="text-center text-[9px] font-medium text-[#7a8188] my-1">Zalo Official Account • Hôm nay</div>
              <AnimatePresence>
                {messages.map((q) => (
                  <motion.div key={q.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className={`flex ${q.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-xl px-3 py-2 text-[11px] leading-relaxed ${q.role === 'user' ? 'bg-[#e5efff] text-slate-800 border border-[#0068ff]/10 rounded-tr-sm' : 'bg-white border border-slate-200 text-slate-800 shadow-sm rounded-tl-sm'}`}>
                      {q.text}
                      <div className={`text-[8px] mt-1 text-right ${q.role === 'user' ? 'text-indigo-400/80' : 'text-slate-400'}`}>{q.time}</div>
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


const B2BPartnerPortalSimulator = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState('performance');
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profile, setProfile] = useState({
    email: 'wellness_spa@gmail.com',
    phone: '0988 123 456',
    address: '123 Đ. Nguyễn Đình Chiểu, Phường 6, Quận 3, TP.HCM'
  });
  const performanceStatus = "Outstanding";

  const notifications = [
    { id: 1, title: 'Tài liệu đào tạo mới', message: 'Học phần: Bán hàng Xã hội cho Spa đã được thêm.', time: '2 giờ trước', isRead: false, icon: <BookOpen size={14} className="text-blue-500" /> },
    { id: 2, title: 'Cập nhật hiệu suất', message: 'Bạn đã đạt 100 lead trong tháng này!', time: '1 ngày trước', isRead: false, icon: <Activity size={14} className="text-emerald-500" /> },
    { id: 3, title: 'Thông báo quan trọng', message: 'Chính sách trả thưởng mới sẽ áp dụng từ tháng sau.', time: '3 ngày trước', isRead: true, icon: <Megaphone size={14} className="text-amber-500" /> },
  ];

  if (showOnboarding) {
    return <OnboardingFlow onComplete={() => setShowOnboarding(false)} />;
  }

  const navItems = [
    { id: 'performance', label: 'Hiệu suất của tôi', icon: <Activity size={18} /> },
    { id: 'campaigns', label: 'Tạo Chiến dịch', icon: <Megaphone size={18} /> },
    { id: 'nurturing', label: 'Chăm sóc Lead', icon: <Mail size={18} /> },
    { id: 'training', label: 'Tài nguyên Đào tạo', icon: <BookOpen size={18} /> },
    { id: 'referrals', label: 'Quản lý Giới thiệu', icon: <Users size={18} /> },
    { id: 'crm', label: 'CRM Leads', icon: <Users size={18} /> },
    { id: 'support', label: 'Hỗ trợ Đối tác', icon: <Headset size={18} /> },
    { id: 'profile', label: 'Hồ sơ cá nhân', icon: <User size={18} /> },
  ];

  const currentTier = 'Gold' as keyof typeof TIER_CONFIG;

  const TierProgressionTracker = () => {
    const nextTier = 'Platinum' as keyof typeof TIER_CONFIG;
    const currentRate = TIER_CONFIG[currentTier]?.rate;
    const nextRate = TIER_CONFIG[nextTier]?.rate;
    
    const criteria = [
      { label: 'Doanh số', current: 450, target: 500, unit: 'M' },
      { label: 'Đào tạo đã hoàn thành', current: 100, target: 100, unit: '%' },
      { label: 'Giới thiệu Hàng tháng', current: 145, target: 200, unit: '' }
    ];

    return (
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Hạng hiện tại: {currentTier}</div>
            <h3 className="text-lg font-black text-slate-800 font-sans">Tiến trình lên {nextTier}</h3>
          </div>
          <Award size={24} className="text-amber-500" />
        </div>
        
        <div className="space-y-5">
          {criteria.map((c, i) => {
            const progress = Math.min(100, (c.current / c.target) * 100);
            return (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700">{c.label}</span>
                  <span className="text-[10px] font-mono font-bold text-slate-500">
                    {c.current}{c.unit} / {c.target}{c.unit}
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className={`h-full rounded-full transition-all ${progress === 100 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]' : 'bg-indigo-500'}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 p-4 bg-amber-50 border border-amber-100 rounded-xl">
           <div className="text-[10px] font-black text-amber-600 uppercase tracking-[0.2em] mb-1">Mở khóa Cột mốc Tiếp theo</div>
           <p className="text-[10px] text-amber-700 leading-relaxed font-medium">Đạt 500M Doanh số và 200 Lượt giới thiệu để lên hạng **{nextTier}**. Bạn sẽ nâng hoa hồng lên **{nextRate}** (từ {currentRate}) và được tham gia Hội nghị Thượng đỉnh VIP.</p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden min-h-[700px] relative">
      {/* Persistent Sidebar */}
      <motion.aside 
        animate={{ width: isSidebarCollapsed ? '72px' : '240px' }}
        className="bg-slate-900 flex flex-col border-r border-slate-800 shrink-0 relative transition-all"
      >
        <div className="p-6 flex items-center justify-between overflow-hidden whitespace-nowrap">
          {!isSidebarCollapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white font-black text-sm tracking-tighter flex items-center gap-2">
              <div className="w-6 h-6 bg-indigo-500 rounded-lg flex items-center justify-center">
                <Zap size={14} />
              </div>
              PARTNER HUB
            </motion.div>
          )}
          {isSidebarCollapsed && (
            <div className="w-6 h-6 bg-indigo-500 rounded-lg flex items-center justify-center mx-auto">
               <Zap size={14} className="text-white" />
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all relative group ${
                activeSection === item.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <div className="shrink-0">{item.icon}</div>
              {!isSidebarCollapsed && (
                <span className="text-xs font-bold whitespace-nowrap">{item.label}</span>
              )}
              {isSidebarCollapsed && (
                <div className="absolute left-16 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity font-bold uppercase tracking-widest whitespace-nowrap z-50 border border-slate-700">
                  {item.label}
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 mt-auto">
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="w-full p-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all flex items-center justify-center"
          >
            <ArrowRight className={`transition-transform duration-300 ${isSidebarCollapsed ? '' : 'rotate-180'}`} size={18} />
          </button>
        </div>
      </motion.aside>

      {/* Portal Content Area */}
      <main className="flex-1 flex flex-col bg-slate-50 relative h-full">
        <header className="flex-shrink-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10 sticky top-0">
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="text-slate-400">Portal</span>
            <span className="text-slate-300">/</span>
            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1 ${TIER_CONFIG[currentTier]?.bg} ${TIER_CONFIG[currentTier]?.color} ${TIER_CONFIG[currentTier]?.border}`}>
              <Shield size={10} /> {currentTier} Partner - {performanceStatus}
            </span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-700 font-bold">{navItems.find(i => i.id === activeSection)?.label}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
               <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
               <input 
                 type="text" 
                 placeholder="Tìm kiếm..." 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="pl-9 pr-4 py-2 border border-slate-200 rounded-full text-xs outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 w-48 transition-all focus:w-64"
               />
            </div>
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 relative"
              >
                <Bell size={18} />
                {notifications.filter(n => !n.isRead).length > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                )}
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-20"
                  >
                    <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                      <h4 className="font-bold text-slate-800 text-sm">Thông báo</h4>
                      <button className="text-[10px] text-indigo-600 font-bold hover:underline">Đánh dấu đã đọc</button>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto">
                      {notifications.map(notification => (
                         <div key={notification.id} className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors flex gap-3 ${!notification.isRead ? 'bg-indigo-50/30' : ''}`}>
                            <div className="mt-0.5 shrink-0">
                               {notification.icon}
                            </div>
                            <div>
                               <h5 className="text-xs font-bold text-slate-800 mb-1">{notification.title}</h5>
                               <p className="text-[10px] text-slate-500 leading-relaxed mb-2">{notification.message}</p>
                               <span className="text-[9px] font-bold text-slate-400">{notification.time}</span>
                            </div>
                            {!notification.isRead && (
                               <div className="w-2 h-2 bg-indigo-500 rounded-full shrink-0 mt-1.5 ml-auto"></div>
                            )}
                         </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-6 md:p-10 relative">
          <AnimatePresence mode="wait">
            {activeSection === 'performance' && (
              <motion.div 
              key="perf"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-6">
                <span className="cursor-pointer hover:text-slate-600 flex items-center gap-1.5"><Globe size={14} /> Portal</span>
                <ChevronRight size={12} />
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1.5 ${TIER_CONFIG[currentTier]?.bg} ${TIER_CONFIG[currentTier]?.color} ${TIER_CONFIG[currentTier]?.border} shadow-sm`}>
                  <Shield size={10} /> {currentTier} Partner • {performanceStatus}
                </span>
                <ChevronRight size={12} />
                <span className="text-indigo-600 font-bold">Hiệu suất của tôi</span>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-luxury relative mt-6">
                 <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent z-10" />
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <polygon points="0,100 100,0 100,100" fill="currentColor" className="text-gold-500" />
                    </svg>
                 </div>
                 <div className="relative z-20 p-6 md:p-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-1">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-50 border border-gold-200 text-gold-600 text-[10px] font-bold uppercase tracking-widest mb-4 shadow-sm">
                        <Play size={12} className="text-emerald-500" /> Hướng dẫn Bắt đầu
                      </div>
                      <h3 className="text-3xl font-serif font-black text-slate-800 tracking-tight mb-2">Hệ thống Tăng trưởng Nu Skin Growth System</h3>
                      <p className="text-slate-500 text-sm leading-relaxed max-w-lg mb-6">
                        Khám phá cách hệ thống Zero-Ad Pipeline tự động hóa thu thập lead và chuyển đổi B2B, giúp bạn nhanh chóng thăng hạng với Nu Skin Velocity.
                      </p>
                      <button className="bg-gold-500 text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gold-600 transition-colors shadow-lg shadow-gold-500/20 flex items-center gap-2">
                        <Play size={16} /> Xem Video Giới thiệu (3:45)
                      </button>
                    </div>
                    <div className="w-full md:w-72 aspect-video bg-slate-900 rounded-xl border border-slate-800 shadow-xl relative overflow-hidden group cursor-pointer shrink-0">
                       <div className="absolute inset-0 bg-gradient-to-br from-gold-500/20 to-slate-900/40 mix-blend-overlay"></div>
                       <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:scale-110 group-hover:bg-white/20 transition-all shadow-[0_0_15px_rgba(201,168,76,0.3)]">
                           <Play size={20} className="text-white ml-1" />
                         </div>
                       </div>
                       <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/60 rounded text-[9px] font-bold text-white backdrop-blur">3:45</div>
                       <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-gold-600/90 rounded text-[9px] font-bold text-white backdrop-blur flex items-center gap-1 shadow-sm"><Award size={10} /> Dành cho Đối tác</div>
                    </div>
                 </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h2 className="text-3xl font-serif font-black text-slate-800 tracking-tight">Tổng quan Hiệu suất</h2>
                  <TierBadge tier="Gold" size="md" />
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden lg:block">
                    <PartnerTierLegend variant="horizontal" />
                  </div>
                  <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm text-center">
                    <div className="text-[10px] font-black text-slate-400 uppercase">Điểm của bạn</div>
                    <div className="text-lg font-black text-indigo-600">2,450 CV</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-all group">
                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 group-hover:text-indigo-500">Người dùng Mới</div>
                   <div className="text-2xl font-black text-slate-800">1,245</div>
                   <div className="mt-2 text-[10px] text-emerald-500 font-bold">+12% tháng này</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-300 transition-all group">
                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 group-hover:text-emerald-500">Tỷ lệ CĐ TB</div>
                   <div className="text-2xl font-black text-slate-800">12.4%</div>
                   <div className="mt-2 text-[10px] text-slate-400 font-bold">Mục tiêu: 10%</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 transition-all group">
                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 group-hover:text-blue-500">Hoa hồng Nhận được</div>
                   <div className="text-2xl font-black text-indigo-600">135M</div>
                   <div className="mt-2 text-[10px] text-indigo-500 font-bold uppercase tracking-tighter">Áp dụng mức Gold ({TIER_CONFIG['Gold'].rate})</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-300 transition-all group">
                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 group-hover:text-amber-500">Thưởng Cột mốc</div>
                   <div className="text-2xl font-black text-amber-600 font-sans">{TIER_CONFIG['Gold'].bonus}</div>
                   <div className="mt-2 text-[10px] text-amber-500 font-bold uppercase tracking-tighter">Thưởng Doanh số Hạng Gold</div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                      <Zap size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Cột mốc Giới thiệu Theo hạng</h3>
                      <p className="text-[10px] text-slate-500 font-medium">Nhận thêm tiền thưởng bằng cách đạt mục tiêu doanh số của hạng.</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {Object.entries(TIER_CONFIG).map(([t, cfg]) => (
                      <div key={t} className={`px-2 py-1 rounded text-[8px] font-black uppercase border ${cfg.bg} ${cfg.border} ${cfg.color}`}>
                        {t}: {cfg.bonus}
                      </div>
                    ))}
                  </div>
                </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {[
                     { label: 'Tăng tốc Giới thiệu', target: '50 Refs', bonus: TIER_CONFIG['Silver'].bonus, progress: 100, status: 'Đã nhận', color: 'bg-emerald-500' },
                     { label: 'Doanh số Cao', target: '250M Vol', bonus: TIER_CONFIG['Gold'].bonus, progress: 100, status: 'Đã nhận', color: 'bg-emerald-500' },
                     { label: 'Chuẩn bị Platinum', target: '500M Vol', bonus: TIER_CONFIG['Platinum'].bonus, progress: 90, status: 'Đang tiến hành', color: 'bg-amber-500' }
                   ].map((m, i) => (
                     <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100 relative overflow-hidden group">
                        <div className={`absolute top-0 right-0 p-2 text-[7px] font-black uppercase tracking-tighter rounded-bl-lg ${m.status === 'Đã nhận' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                          {m.status}
                        </div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{m.label}</div>
                        <div className="text-lg font-black text-slate-800 mb-1">{m.bonus}</div>
                        <div className="text-[10px] font-bold text-slate-500 mb-4">Mục tiêu: {m.target}</div>
                        <div className="space-y-1.5 pt-4 border-t border-slate-200">
                          <div className="flex justify-between items-center text-[9px] font-bold text-slate-600">
                            <span>Tiến độ</span>
                            <span>{m.progress}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                             <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${m.progress}%` }}
                              className={`h-full rounded-full ${m.color}`}
                             />
                          </div>
                        </div>
                     </div>
                   ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                       <div className="flex justify-between items-center mb-8">
                         <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                           <Globe size={20} className="text-indigo-600" /> Phân tích Giới thiệu Trực tiếp
                         </h3>
                         <div className="flex gap-2">
                           <button className="text-[10px] font-bold text-slate-500 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors uppercase tracking-widest">7 Ngày</button>
                           <button className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100 uppercase tracking-widest">30 Ngày</button>
                         </div>
                       </div>
                       
                       <div className="h-[250px] mb-8 w-full">
                         <ResponsiveContainer width="100%" height="100%">
                           <LineChart 
                             data={[
                               { name: 'Th11', leads: 320, conv: 8 }, 
                               { name: 'Th12', leads: 450, conv: 10 }, 
                               { name: 'Th1', leads: 410, conv: 9 },
                               { name: 'Th2', leads: 550, conv: 12 }, 
                               { name: 'Th3', leads: 700, conv: 15 }, 
                               { name: 'Th4', leads: 820, conv: 18 }
                             ]}
                             margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                           >
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                             <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} dy={10} />
                             <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                             <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#C9A84C' }} />
                             <RechartsTooltip 
                               contentStyle={{ borderRadius: '12px', border: '1px solid #f8fafc', boxShadow: '0 8px 30px rgb(0 0 0 / 0.04)', fontSize: '12px', fontWeight: 'bold' }}
                               itemStyle={{ color: '#1e293b' }}
                             />
                             <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                             <Line yAxisId="left" type="monotone" dataKey="leads" name="Lượt tạo Lead" stroke="#334155" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6, fill: '#334155' }} />
                             <Line yAxisId="right" type="monotone" dataKey="conv" name="Tỷ lệ CĐ (%)" stroke="#C9A84C" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6, fill: '#C9A84C' }} />
                           </LineChart>
                         </ResponsiveContainer>
                       </div>

                       <div className="space-y-4">
                         {[
                           { name: 'Chiến dịch TR90 Mùa hè', clicks: 1250, conversion: '3.2%', link: 'scanner.ai/ref/sum_24', trend: 'up' },
                           { name: 'Sự kiện LumiSpa Đặc biệt', clicks: 840, conversion: '1.8%', link: 'scanner.ai/ref/lumi_d1', trend: 'down' }
                         ].map((campaign, i) => (
                           <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-slate-50 border border-slate-100 rounded-2xl gap-4 hover:border-indigo-100 transition-colors group">
                              <div className="flex-1">
                                <div className="text-sm font-bold text-slate-800 mb-1">{campaign.name}</div>
                                <div className="flex items-center gap-2">
                                   <div className="text-[10px] font-mono text-indigo-600 bg-white border border-slate-200 px-2 py-0.5 rounded">{campaign.link}</div>
                                   <div className={`text-[10px] font-black uppercase ${campaign.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                     {campaign.trend === 'up' ? '↑ Tăng trưởng' : '↓ Ổn định'}
                                   </div>
                                </div>
                              </div>
                              <div className="flex gap-10 items-center shrink-0">
                                 <div className="text-center">
                                   <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Số Clicks</div>
                                   <div className="text-sm font-black text-slate-800">{campaign.clicks.toLocaleString()}</div>
                                 </div>
                                 <div className="text-center">
                                   <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Tỷ lệ CĐ</div>
                                   <div className="text-sm font-black text-emerald-600">{campaign.conversion}</div>
                                 </div>
                                 <button className="p-3 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-all text-slate-400 hover:text-indigo-600">
                                   <Share2 size={18} />
                                 </button>
                              </div>
                           </div>
                         ))}
                       </div>
                    </div>
                 </div>
                 <div className="lg:col-span-1">
                    <TierProgressionTracker />
                 </div>
              </div>

              <div className="space-y-6 pt-8 border-t border-slate-200 mt-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-2">
                  <span className="cursor-pointer hover:text-slate-600 flex items-center gap-1.5"><Globe size={14} /> Portal</span>
                  <ChevronRight size={12} />
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1.5 ${TIER_CONFIG[currentTier]?.bg} ${TIER_CONFIG[currentTier]?.color} ${TIER_CONFIG[currentTier]?.border} shadow-sm`}>
                    <Shield size={10} /> {currentTier} Partner • {performanceStatus}
                  </span>
                  <ChevronRight size={12} />
                  <span className="cursor-pointer hover:text-slate-600">Hiệu suất của tôi</span>
                  <ChevronRight size={12} />
                  <span className="text-amber-600 font-bold">Bảng Xếp Hạng Toàn Cầu</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-serif font-black text-slate-800 tracking-tight">Bảng Xếp Hạng Toàn Cầu</h3>
                    <p className="text-sm text-slate-500 font-medium">Xem vị trí của bạn so với các đối tác B2B khác trong mạng lưới Nu Skin.</p>
                  </div>
                  <PartnerTierLegend />
                </div>
                <GamificationCenter />
              </div>
            </motion.div>
          )}

          {activeSection === 'campaigns' && (
            <motion.div 
              key="campaigns"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-6">
                <span className="cursor-pointer hover:text-slate-600 flex items-center gap-1.5"><Globe size={14} /> Portal</span>
                <ChevronRight size={12} />
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1.5 ${TIER_CONFIG[currentTier]?.bg} ${TIER_CONFIG[currentTier]?.color} ${TIER_CONFIG[currentTier]?.border} shadow-sm`}>
                  <Shield size={10} /> {currentTier} Partner • {performanceStatus}
                </span>
                <ChevronRight size={12} />
                <span className="text-indigo-600 font-bold">Tạo Chiến dịch</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
          <h2 className="text-3xl font-serif font-black text-slate-800 tracking-tight">Trình Xây dựng Chiến dịch</h2>
          <p className="text-sm text-slate-500 font-medium text-balance">Thiết kế và triển khai các chiến lược giới thiệu tùy chỉnh với link theo dõi theo hạng và phân tích ROI chuyên sâu.</p>
                </div>
                <div className="hidden lg:block">
                  <PartnerTierLegend variant="horizontal" />
                </div>
              </div>
              <CampaignBuilder />
            </motion.div>
          )}

          {activeSection === 'nurturing' && (
            <motion.div 
              key="nurturing"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-6">
                <span className="cursor-pointer hover:text-slate-600 flex items-center gap-1.5"><Globe size={14} /> Portal</span>
                <ChevronRight size={12} />
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1.5 ${TIER_CONFIG[currentTier]?.bg} ${TIER_CONFIG[currentTier]?.color} ${TIER_CONFIG[currentTier]?.border} shadow-sm`}>
                  <Shield size={10} /> {currentTier} Partner • {performanceStatus}
                </span>
                <ChevronRight size={12} />
                <span className="text-indigo-600 font-bold">Chăm sóc Lead</span>
              </div>
              <div>
                <h2 className="text-3xl font-serif font-black text-slate-800 tracking-tight">Chuỗi Chăm sóc Lead</h2>
                <p className="text-sm text-slate-500 font-medium">Tự động hoá các phản hồi B2B của bạn dựa trên các hành vi tương tác từ chiến dịch.</p>
              </div>
              <LeadNurturingSimulator />
            </motion.div>
          )}

          {activeSection === 'training' && (
            <motion.div 
              key="training"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-6 mt-4">
                <span className="cursor-pointer hover:text-slate-600 flex items-center gap-1.5"><Globe size={14} /> Portal</span>
                <ChevronRight size={12} />
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1.5 ${TIER_CONFIG[currentTier]?.bg} ${TIER_CONFIG[currentTier]?.color} ${TIER_CONFIG[currentTier]?.border} shadow-sm`}>
                  <Shield size={10} /> {currentTier} Partner • {performanceStatus}
                </span>
                <ChevronRight size={12} />
                <span className="text-indigo-600 font-bold">Tài nguyên Đào tạo</span>
              </div>
              <div className="mb-8">
                <h2 className="text-3xl font-serif font-black text-slate-800 tracking-tight">Tài nguyên Đào tạo</h2>
                <p className="text-sm text-slate-500 font-medium">Nắm vững hệ thống và mở khóa tiềm năng của bạn.</p>
              </div>
              <PartnerTrainingSimulator />
            </motion.div>
          )}

          {activeSection === 'referrals' && (
            <motion.div 
              key="refs"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-6">
                <span className="cursor-pointer hover:text-slate-600 flex items-center gap-1.5"><Globe size={14} /> Portal</span>
                <ChevronRight size={12} />
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1.5 ${TIER_CONFIG[currentTier]?.bg} ${TIER_CONFIG[currentTier]?.color} ${TIER_CONFIG[currentTier]?.border} shadow-sm`}>
                  <Shield size={10} /> {currentTier} Partner • {performanceStatus}
                </span>
                <ChevronRight size={12} />
                <span className="text-indigo-600 font-bold">Quản lý Giới thiệu</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-serif font-black text-slate-800 tracking-tight">Quản lý Giới thiệu</h2>
                  <p className="text-sm text-slate-500 font-medium">Theo dõi chi tiết và quản lý chiến dịch.</p>
                </div>
                <div className="hidden md:block">
                  <PartnerTierLegend />
                </div>
              </div>
              <AffiliateEngineSimulator />
              <div className="bg-white border border-slate-200 shadow-luxury rounded-2xl p-8 text-slate-800 relative overflow-hidden">
                 <div className="relative z-10">
                   <h4 className="text-xl font-serif font-bold text-slate-800 mb-2">Phát triển nhóm của bạn?</h4>
                   <p className="text-sm text-slate-500 mb-6 max-w-sm">Mời các đối tác khác và nhận hoa hồng từ mạng lưới của họ. Tăng hạng Nu Skin của bạn nhanh hơn.</p>
                   <button className="bg-gold-500 text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gold-600 shadow-lg shadow-gold-500/20 transition-colors">Mời Đối tác</button>
                 </div>
                 <div className="absolute top-0 right-0 p-10 opacity-5 text-gold-500 rotate-12 scale-150"><Users size={120} /></div>
              </div>
            </motion.div>
          )}

          {activeSection === 'crm' && (
            <motion.div 
              key="crm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 flex flex-col h-[600px]"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-6">
                <span className="cursor-pointer hover:text-slate-600 flex items-center gap-1.5"><Globe size={14} /> Portal</span>
                <ChevronRight size={12} />
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1.5 ${TIER_CONFIG[currentTier]?.bg} ${TIER_CONFIG[currentTier]?.color} ${TIER_CONFIG[currentTier]?.border} shadow-sm`}>
                  <Shield size={10} /> {currentTier} Partner • {performanceStatus}
                </span>
                <ChevronRight size={12} />
                <span className="text-indigo-600 font-bold">CRM Leads</span>
              </div>
              <div>
                <h2 className="text-3xl font-serif font-black text-slate-800 tracking-tight">CRM Leads</h2>
                <p className="text-sm text-slate-500 font-medium">Bảng theo dõi TDEE, Lead Source, và trạng thái khách hàng tiềm năng.</p>
              </div>
              <div className="flex-1 min-h-[400px]">
                <CRMDashboardSimulator />
              </div>
            </motion.div>
          )}

          {activeSection === 'support' && (
            <motion.div 
              key="support"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-6">
                <span className="cursor-pointer hover:text-slate-600 flex items-center gap-1.5"><Globe size={14} /> Portal</span>
                <ChevronRight size={12} />
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1.5 ${TIER_CONFIG[currentTier]?.bg} ${TIER_CONFIG[currentTier]?.color} ${TIER_CONFIG[currentTier]?.border} shadow-sm`}>
                  <Shield size={10} /> {currentTier} Partner • {performanceStatus}
                </span>
                <ChevronRight size={12} />
                <span className="text-indigo-600 font-bold">Hỗ trợ Đối tác</span>
              </div>
              <div>
                <h2 className="text-3xl font-serif font-black text-slate-800 tracking-tight">Hỗ trợ Đối tác</h2>
                <p className="text-sm text-slate-500 font-medium">Hỗ trợ trực tuyến cho tiến trình phát triển và thăng hạng B2B của bạn.</p>
              </div>
              <ZaloSupportWidget />
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Hỗ trợ Kỹ thuật</div>
                    <div className="text-xs font-bold text-slate-800 mb-1">integration@nuskin.com</div>
                    <div className="text-[10px] text-slate-500">Thời gian phản hồi thông thường: 4 giờ</div>
                 </div>
                 <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Hoa hồng & Thứ Hạng</div>
                    <div className="text-xs font-bold text-slate-800 mb-1">partners@nuskin.com</div>
                    <div className="text-[10px] text-slate-500">Thời gian phản hồi thông thường: 24 giờ</div>
                 </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-3xl mx-auto space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-6">
                <span className="cursor-pointer hover:text-slate-600 flex items-center gap-1.5"><Globe size={14} /> Portal</span>
                <ChevronRight size={12} />
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border flex items-center gap-1.5 ${TIER_CONFIG[currentTier]?.bg} ${TIER_CONFIG[currentTier]?.color} ${TIER_CONFIG[currentTier]?.border} shadow-sm`}>
                  <Shield size={10} /> {currentTier} Partner • {performanceStatus}
                </span>
                <ChevronRight size={12} />
                <span className="text-indigo-600 font-bold">Hồ sơ Của bạn</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-serif font-black text-slate-800 tracking-tight">Hồ sơ Của bạn</h2>
                  <p className="text-sm text-slate-500 font-medium">Quản lý nhận dạng đối tác và thông tin liên hệ B2B.</p>
                </div>
                <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-300">
                  <User size={24} />
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-8">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                  <User size={20} className="text-indigo-600" />
                  <h3 className="text-lg font-black text-slate-800">Thông tin Liên hệ (Contact Information)</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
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
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </main>
        <FloatingZaloChatWidget />
      </div>
    );
  };

  const renderModule10 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(9)} className="p-2.5 bg-white border border-slate-200 hover:border-rose-500 hover:text-rose-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-rose-600 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 10: Đa kênh
        </h2>
      </div>
      <OmniChannelSimulator />
    </div>
  );

  const renderModule11 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(10)} className="p-2.5 bg-white border border-slate-200 hover:border-indigo-500 hover:text-indigo-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-indigo-700 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 11: Phân tích B2B
        </h2>
      </div>
      <B2BAnalyticsSimulator />
    </div>
  );

  const renderModule12 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(11)} className="p-2.5 bg-white border border-slate-200 hover:border-blue-500 hover:text-blue-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-blue-700 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 12: CRM B2B (Trọng tâm Đối tác Nu Skin)
        </h2>
      </div>
      <B2BCRMSimulator />
    </div>
  );

  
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
        <CalendarBookingSimulator />
        <div className="bg-emerald-50/50 p-8 rounded-2xl border border-emerald-100 flex flex-col justify-center items-center text-center h-full">
           <Calendar size={48} className="text-emerald-300 mb-4" />
           <h4 className="text-emerald-800 font-bold mb-2">Kết nối 2 chiều</h4>
           <p className="text-sm text-emerald-600 font-medium">Lịch được đồng bộ hai chiều với Google Calendar của các kỹ thuật viên. Khách hàng chọn giờ rảnh thực tế.</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
        <FulfillmentSimulator />
        <div className="bg-amber-50/50 p-8 rounded-2xl border border-amber-100 flex flex-col justify-center items-center text-center h-full">
           <ShoppingCart size={48} className="text-amber-300 mb-4" />
           <h4 className="text-amber-800 font-bold mb-2">Api Dropship NuSkin</h4>
           <p className="text-sm text-amber-600 font-medium">Mọi đơn hàng từ Lead Magnet sẽ được đẩy thẳng sang kho Nu Skin xử lý. Không cần trữ hàng, không quản lý vận chuyển.</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
        <AIB2CBotSimulator />
        <div className="bg-teal-50/50 p-8 rounded-2xl border border-teal-100 flex flex-col justify-center items-center text-center h-full">
           <Bot size={48} className="text-teal-300 mb-4" />
           <h4 className="text-teal-800 font-bold mb-2">Trợ lý Tự động 24/7</h4>
           <p className="text-sm text-teal-600 font-medium">B2C Bot không chỉ thu thập Data mà còn tự động trả lời thắc mắc, phân loại tệp nóng/lạnh trước khi chuyển cho sale.</p>
        </div>
      </div>
    </div>
  );

  const renderModule13 = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={() => setActiveModule(12)} className="p-2.5 bg-white border border-slate-200 hover:border-purple-500 hover:text-purple-600 transition-colors rounded-xl shadow-sm">
          <ArrowRight size={18} className="rotate-180" />
        </button>
        <h2 className="text-xl text-purple-700 uppercase tracking-widest font-black flex items-center gap-2">
          &gt; Module 13: Cổng Đối tác B2B
        </h2>
      </div>
      <B2BPartnerPortalSimulator />
    </div>
  );

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen font-sans flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Header */}
      <nav className="border-b border-slate-200 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white shrink-0 gap-4 shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
          <div className="text-sm font-black tracking-tight text-slate-800 cursor-pointer flex items-center gap-2" onClick={() => setActiveModule(null)}>
             <Activity className="text-emerald-500" size={18} />
             Hệ thống <span className="font-medium text-slate-500">Nu-Growth v2.0</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 sm:gap-6 text-xs uppercase font-bold text-slate-500 tracking-wider">
          <span className="text-emerald-600 flex items-center gap-1.5"><span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Chế độ Không Quảng Cáo</span>
          <span className="text-blue-600 flex items-center gap-1.5"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Hệ thống Velocity</span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-4 sm:p-8 overflow-y-auto w-full">
        <div className="max-w-6xl w-full mx-auto pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule === null ? 'overview' : `module-${activeModule}`}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeModule === null && renderOverview()}
              {activeModule === 1 && renderModule1()}
              {activeModule === 2 && renderModule2()}
              {activeModule === 3 && renderModule3()}
              {activeModule === 4 && renderModule4()}
              {activeModule === 5 && renderModule5()}
              {activeModule === 6 && renderModule6()}
              {activeModule === 7 && renderModule7()}
              {activeModule === 8 && renderModule8()}
              {activeModule === 9 && renderModule9()}
              {activeModule === 10 && renderModule10()}
              {activeModule === 11 && renderModule11()}
              {activeModule === 12 && renderModule12()}
              {activeModule === 13 && renderModule13()}
              {activeModule === 14 && renderModule14()}
              {activeModule === 15 && renderModule15()}
              {activeModule === 16 && renderModule16()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <ToastContainer aria-label="Notifications" />
    </div>
  );
}
