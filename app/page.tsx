'use client';

import { useState } from 'react';

export default function TipCalculator() {
  const [bill, setBill] = useState<number | ''>('');
  const [isTipSelected, setIsTipSelected] = useState(false);
  const [result, setResult] = useState({ tip: 0, total: 0 });

  const handleCalculate = () => {
    const billAmount = Number(bill);
    if (!bill || billAmount < 0) {
        setResult({ tip: 0, total: 0 });
        return;
    }

    const tipRate = isTipSelected ? 0.05 : 0;
    const tipAmount = billAmount * tipRate;
    const totalAmount = billAmount + tipAmount;

    setResult({ tip: tipAmount, total: totalAmount });
  };

  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center p-6 font-sans">
      
      <div className="bg-white w-full max-w-[480px] rounded-[40px] p-8 md:p-10 shadow-[0_20px_60px_-15px_rgba(14,165,233,0.15)] border border-sky-100 relative overflow-hidden">
        
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col space-y-8">
          
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
              Tip Calculator <span className="text-sky-500"></span>
            </h1>
          </div>

          <div className="space-y-6">
            
            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-600 pl-2">ยอดบิล</label>
              <div className="relative group">
                 <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl text-slate-300 font-bold transition-colors group-focus-within:text-sky-500">฿</span>
                <input
                  type="number"
                  value={bill}
                  onChange={(e) => setBill(e.target.value === '' ? '' : parseFloat(e.target.value))}
                  placeholder="0"
                  className="w-full bg-slate-50 shadow-inner rounded-[25px] py-5 pl-14 pr-6 text-3xl font-bold text-slate-700 placeholder-slate-300 focus:outline-none focus:bg-white focus:ring-4 focus:ring-sky-100 transition-all duration-300"
                />
              </div>
            </div>

            <div className="space-y-3">
               <label className="block text-sm font-bold text-slate-600 pl-2">เลือกทิป</label>
              <button
                onClick={() => setIsTipSelected(!isTipSelected)}
                className={`w-full py-5 rounded-[25px] text-xl font-bold transition-all duration-300 flex items-center justify-center gap-3 border-2
                  ${isTipSelected 
                    ? 'bg-gradient-to-r from-sky-400 to-blue-500 text-white border-transparent shadow-[0_10px_20px_-5px_rgba(14,165,233,0.4)] transform -translate-y-1' 
                    : 'bg-white text-slate-400 border-slate-100 hover:border-sky-200 hover:text-sky-500 hover:shadow-lg'
                  }`}
              >
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isTipSelected ? 'bg-white/20' : 'bg-slate-100'}`}>
                    {isTipSelected 
                        ? <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"></path></svg>
                        : <span className="text-slate-400 text-xs">5%</span>
                    }
                 </div>
                ทิป 5%
              </button>
            </div>

            <button
              onClick={handleCalculate}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white text-lg font-bold py-5 rounded-[25px] shadow-xl shadow-slate-200 transition-all duration-300 transform hover:-translate-y-1 active:scale-[0.98]"
            >
              คำนวณ
            </button>
          </div>

          <div className="bg-blue-50/80 backdrop-blur-sm rounded-[30px] p-6 space-y-5 border border-blue-100 mt-4">
            
            <div className="flex justify-between items-center">
                <span className="text-blue-800 font-medium text-sm uppercase tracking-wider">ยอดทิป</span>
                <span className="text-2xl font-bold text-sky-600">
                 +{result.tip.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                </span>
            </div>

            <div className="h-px bg-blue-200 w-full"></div>

            <div className="flex justify-between items-end">
                <span className="text-slate-800 font-bold text-lg pb-1">รวมทั้งหมด</span>
                <span className="text-4xl font-extrabold text-slate-900 leading-none">
                  ฿{result.total.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}