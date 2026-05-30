import React, { useState } from 'react';
import { Info, Calculator } from 'lucide-react';
import { cn } from '../lib/utils';

export function BmiHelper() {
  const [height, setHeight] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState(false);

  const calculateBmi = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) return null;
    
    // if height is > 3, assume it's cm
    const hInMeters = h > 3 ? h / 100 : h;
    const bmi = w / (hInMeters * hInMeters);
    return bmi.toFixed(1);
  };

  const bmi = calculateBmi();

  return (
    <div className="mb-4">
      <button 
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
      >
        <Calculator size={16} className="mr-1.5" /> 
        不知道BMI指数？点击计算
      </button>

      {isExpanded && (
        <div className="mt-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end mb-4">
            <div className="flex-1 w-full">
              <label className="block text-slate-700 mb-1.5 font-medium">身高 (cm 或 m)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="例如: 175 或 1.75"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div className="flex-1 w-full">
              <label className="block text-slate-700 mb-1.5 font-medium">体重 (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="例如: 65"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
          
          {bmi && (
            <div className="flex items-center gap-3 py-2 border-t border-slate-200">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                <Info size={20} />
              </div>
              <div>
                <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider">您的BMI计算结果</div>
                <div className="text-xl font-bold text-slate-800">{bmi} <span className="text-sm font-normal text-slate-500">kg/m²</span></div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
