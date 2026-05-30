import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { scales, ScaleDefinition, CATEGORY_LABELS, ScaleCategory } from '../data/scales';
import { Moon, Activity, ArrowRight, Info, Construction, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

const ScaleCard: React.FC<{ 
  scale: ScaleDefinition; 
  isSelected: boolean; 
  onToggle: () => void 
}> = ({ scale, isSelected, onToggle }) => {
  const isAvailable = scale.isImplemented;

  return (
    <div 
      className={cn(
        "block group bg-white rounded-2xl p-6 border transition-all h-full flex flex-col relative",
        isAvailable ? "border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 cursor-pointer" : "border-slate-100 bg-slate-50 opacity-80",
        isSelected ? "ring-2 ring-indigo-600 border-transparent bg-indigo-50/10" : ""
      )}
      onClick={isAvailable ? onToggle : undefined}
    >
      {isAvailable && (
        <div className="absolute top-4 right-4 z-10 transition-transform hover:scale-110">
          <div className={cn(
            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
            isSelected ? "bg-indigo-600 border-indigo-600" : "border-slate-300 group-hover:border-indigo-400"
          )}>
            {isSelected && <CheckCircle2 size={14} className="text-white" />}
          </div>
        </div>
      )}

      <div className="flex justify-between items-start mb-4">
        <div className={cn(
          "p-3 rounded-xl",
          scale.category === 'insomnia' || scale.category === 'sleepiness' || scale.category === 'osa' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600',
          !isAvailable && "grayscale opacity-50",
          isSelected && "bg-white shadow-sm"
        )}>
          {scale.category === 'insomnia' ? <Moon size={24} /> : <Activity size={24} />}
        </div>
        <div className="flex gap-2 mr-6 text-right">
          {!isAvailable && (
            <div className="bg-slate-200 text-slate-500 text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1">
              <Construction size={12} /> 待上线
            </div>
          )}
          <div className="bg-slate-100 text-slate-500 text-xs font-medium px-2.5 py-1 rounded-full">
            {scale.itemCount}
          </div>
        </div>
      </div>
      
      <h3 className={cn(
        "text-lg font-semibold mb-2 transition-colors pr-8",
        isAvailable ? (isSelected ? "text-indigo-800" : "text-slate-800 group-hover:text-indigo-600") : "text-slate-600"
      )}>
        {scale.shortTitle}
      </h3>
      <p className="text-xs text-slate-400 mb-2 truncate" title={scale.title}>{scale.title}</p>
      
      <p className="text-sm text-slate-500 mb-4 line-clamp-2 min-h-[40px]">
        {scale.description}
      </p>

      {scale.remarks && (
        <div className="bg-slate-50 p-2.5 rounded-lg mb-6 mt-auto">
          <p className="text-xs text-slate-500 leading-relaxed flex gap-1.5">
            <Info size={14} className="flex-shrink-0 text-slate-400 mt-0.5" />
            <span className="line-clamp-2">{scale.remarks}</span>
          </p>
        </div>
      )}

      {isAvailable ? (
        <div className="mt-auto pt-2 block">
           <div className={cn(
             "flex items-center text-sm font-medium transition-colors",
             isSelected ? "text-indigo-700" : "text-indigo-600"
           )}>
             {isSelected ? "已选择" : "选择量表"}
           </div>
        </div>
      ) : (
        <div className="mt-auto pt-2">
           <div className="flex items-center text-sm font-medium text-slate-400 cursor-not-allowed">
             敬请期待
           </div>
        </div>
      )}
    </div>
  );
};

export default function Dashboard() {
  const [selectedScales, setSelectedScales] = useState<string[]>([]);
  const navigate = useNavigate();

  // Group scales by category
  const categories = Object.keys(CATEGORY_LABELS) as ScaleCategory[];

  const handleToggle = (id: string) => {
    setSelectedScales(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleStartMultiAssessment = () => {
    if (selectedScales.length === 0) return;
    navigate(`/multi-assessment?ids=${selectedScales.join(',')}`);
  };

  return (
    <div className="pb-32">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">临床睡眠量表库</h1>
        <p className="text-slate-500 text-base max-w-3xl leading-relaxed">
          您可以单独选择一个量表，或点击勾选多个量表后，统一发放给患者进行测评，系统将为您生成综合报告。
        </p>
      </div>

      <div className="space-y-12">
        {categories.map(category => {
          const categoryScales = Object.values(scales).filter(s => s.category === category);
          if (categoryScales.length === 0) return null;

          const meta = CATEGORY_LABELS[category];

          return (
            <div key={category} className="scroll-mt-8">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
                  <span className="text-indigo-600">{meta.title.split('、')[0]}</span>
                  {meta.title.split('、')[1] ? `、${meta.title.split('、')[1]}` : ''}
                </h2>
                <p className="text-sm text-slate-500 mt-1">{meta.desc}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {categoryScales.map(scale => (
                  <ScaleCard 
                    key={scale.id} 
                    scale={scale} 
                    isSelected={selectedScales.includes(scale.id)}
                    onToggle={() => handleToggle(scale.id)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Action Bar */}
      <div className={cn(
        "fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] transition-transform duration-300 z-50 flex justify-center",
        selectedScales.length > 0 ? "translate-y-0" : "translate-y-full"
      )}>
        <div className="flex items-center justify-between w-full max-w-5xl px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center font-bold">
              {selectedScales.length}
            </div>
            <div>
              <p className="text-slate-800 font-semibold">已选当量表组</p>
              <p className="text-slate-500 text-xs hidden sm:block">统一发放给患者填写后生成综合解读</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSelectedScales([])}
              className="px-4 py-2 text-slate-500 hover:text-slate-700 font-medium transition-colors"
            >
              清空
            </button>
            <button 
              onClick={handleStartMultiAssessment}
              className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm flex items-center"
            >
              开始患者测评 <ArrowRight size={18} className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
