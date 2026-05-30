import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { scales } from '../data/scales';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ArrowLeft, CheckCircle2, AlertTriangle, HeartPulse, Activity } from 'lucide-react';
import { cn } from '../lib/utils';
import { ScaleCategory } from '../data/scales/types';
import { BmiHelper } from '../components/BmiHelper';

// We can reuse the GaugeChart and getRecommendations logic
function getRecommendations(category: ScaleCategory, severityText: string): string[] {
  const isOk = severityText.includes('好') || severityText.includes('无') || severityText.includes('正常') || severityText.includes('尚可') || severityText.includes('低');
  if (isOk) return ["继续保持良好的作息习惯。", "定期进行适度的身体锻炼，有助于维持深睡眠。", "睡前避免摄入咖啡因及酒精等刺激性物质。"];
  switch (category) {
    case 'insomnia': return ["建议建立固定的起床和睡觉时间，即使在周末也不要轻易改变。", "睡前1小时避免使用电子屏幕，可尝试阅读或冥想。", "严重失眠建议到睡眠医学专科就诊，考虑接受CBT-I。"];
    case 'sleepiness': return ["白天过度嗜睡可能是夜间睡眠不足或存在睡眠呼吸暂停的信号。", "避免在驾驶或操作危险机械前产生困倦感。", "建议进行夜间多导睡眠监测 (PSG)。"];
    case 'osa': return ["存在较高的睡眠呼吸暂停风险，强烈建议前往医院完成睡眠监测 (PSG)。", "可尝试侧卧睡眠，这有助于减轻气道阻塞。", "积极控制体重，能显著改善呼吸暂停症状。"];
    case 'rls': return ["建议进行血清铁蛋白检测，缺铁是不宁腿常见的诱发因素之一。", "睡前可以通过温水泡脚或对腿部进行轻柔按摩缓解不适。", "如症状频繁影响睡眠，请咨询神经内科医生。"];
    case 'circadian': return ["尝试在早晨固定时间接受充足阳光照射，以重塑生物钟节律。", "晚间提前调暗室内光线，减少蓝光暴露有助于褪黑素自然分泌。", "避免在休息日发生过度\"补觉\"。"];
    case 'cognition': return ["过度担心失眠往往会加剧失眠本身，尝试接纳睡眠状态的起伏。", "睡前进行渐进性肌肉放松或正念冥想。", "如果情绪低落持续超过两周，请寻求专业支持。"];
    default: return ["请根据测评结果，如有严重不适，及时向专业医师咨询。"];
  }
}

function GaugeChart({ score, maxScore, colorClass }: { score: number, maxScore: number, colorClass: string }) {
  const percentage = Math.min(100, Math.max(0, (score / (maxScore || 1)) * 100));
  const radius = 40;
  const circumference = Math.PI * radius; 
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  let colorStroke = "#22c55e"; 
  if (colorClass.includes("yellow") || colorClass.includes("orange")) colorStroke = "#f59e0b";
  if (colorClass.includes("red")) colorStroke = "#ef4444";

  return (
    <div className="relative w-32 h-20 flex flex-col items-center justify-end overflow-hidden">
      <svg className="w-full h-full transform -rotate-180" viewBox="0 0 90 45">
        <path d="M 5 45 A 40 40 0 0 1 85 45" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
        <path d="M 5 45 A 40 40 0 0 1 85 45" fill="none" stroke={colorStroke} strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} className="transition-all duration-1000 ease-out" />
      </svg>
      <div className="absolute flex flex-col items-center justify-end bottom-0 mb-1">
        <span className="text-2xl font-extrabold text-slate-800 leading-none">{score}</span>
        <span className="text-[10px] text-slate-400 mt-1 font-medium">/ {maxScore}</span>
      </div>
    </div>
  );
}

export default function MultiAssessment() {
  const [searchParams] = useSearchParams();
  const rawIds = searchParams.get('ids');
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const scaleIds = rawIds ? rawIds.split(',').filter(id => scales[id]) : [];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Record<string, number>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [allResults, setAllResults] = useState<{ scaleId: string; score: number; interpretation: any }[] | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  if (scaleIds.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">未选择任何有效的量表</h2>
        <button onClick={() => navigate('/')} className="text-indigo-600 hover:underline">返回首页</button>
      </div>
    );
  }

  // --- View for overall combined results ---
  if (allResults) {
    return (
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white shadow-sm border border-indigo-100 text-indigo-600 rounded-2xl mb-6">
            <CheckCircle2 size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">患者综合测评报告</h2>
          <p className="text-slate-500">已完成 {allResults.length} 项评估</p>
        </div>

        <div className="space-y-6">
          {allResults.map((result, idx) => {
            const scale = scales[result.scaleId];
            const maxScore = scale.questions.reduce((acc, q) => acc + Math.max(...q.options.map(o => o.value)), 0);
            const recommendations = getRecommendations(scale.category, result.interpretation.severity);
            const isAlert = result.interpretation.color.includes('red') || result.interpretation.color.includes('orange') || result.interpretation.color.includes('yellow');

            return (
              <div key={result.scaleId} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200">
                <div className="bg-slate-50/50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-800">
                    <span className="text-indigo-600 mr-2">[{idx + 1}/{allResults.length}]</span>
                    {scale.title}
                  </h3>
                  <div className={cn(
                    "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold",
                    result.interpretation.color.includes("red") ? "bg-red-50 text-red-700" :
                    result.interpretation.color.includes("orange") || result.interpretation.color.includes("yellow") ? "bg-amber-50 text-amber-700" :
                    "bg-green-50 text-green-700"
                  )}>
                    {!isAlert ? <CheckCircle2 size={14} className="mr-1" /> : <AlertTriangle size={14} className="mr-1" />}
                    {result.interpretation.severity}
                  </div>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  <div className="flex flex-col items-center col-span-1 justify-center border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0">
                    <div className="text-xs font-semibold tracking-wide uppercase text-slate-400 mb-4 flex items-center">
                      <Activity size={14} className="mr-1" /> 量表得分
                    </div>
                    <GaugeChart score={result.score} maxScore={maxScore} colorClass={result.interpretation.color} />
                  </div>
                  <div className="col-span-2">
                    <h4 className="text-sm font-bold text-slate-800 mb-2">结果解读</h4>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">{result.interpretation.description}</p>
                    
                    <div className={cn(
                      "rounded-xl p-4 border",
                      isAlert ? "bg-rose-50 border-rose-100" : "bg-emerald-50 border-emerald-100"
                    )}>
                      <h4 className={cn(
                        "text-xs font-bold mb-2 flex items-center",
                        isAlert ? "text-rose-800" : "text-emerald-800"
                      )}>
                        <HeartPulse size={14} className="mr-1" /> 干预与建议
                      </h4>
                      <ul className={cn(
                        "space-y-1.5 ml-4 list-disc text-xs",
                        isAlert ? "text-rose-700" : "text-emerald-700"
                      )}>
                        {recommendations.slice(0, 2).map((rec, i) => (
                          <li key={i}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center gap-4">
          <button 
            onClick={() => navigate('/history')}
            className="px-6 py-3.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors w-full sm:w-auto"
          >
            查看历史记录
          </button>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-3.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm w-full sm:w-auto"
          >
            结束并返回首页
          </button>
        </div>
      </div>
    );
  }

  // --- View for taking the test ---
  const currentScaleId = scaleIds[currentIndex];
  const scale = scales[currentScaleId];
  const currentAnswers = answers[currentScaleId] || {};

  const handleOptionSelect = (questionId: string, optIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentScaleId]: {
        ...(prev[currentScaleId] || {}),
        [questionId]: optIndex
      }
    }));
  };

  const isCurrentComplete = scale.questions.every(q => currentAnswers[q.id] !== undefined);
  const isLastScale = currentIndex === scaleIds.length - 1;

  const handleNextOrSubmit = async () => {
    if (!isCurrentComplete || !currentUser) return;

    if (!isLastScale) {
      setCurrentIndex(prev => prev + 1);
      return;
    }

    // Attempt to save all results to Firebase and calculate final results.
    setIsSubmitting(true);
    const finalResults = [];

    try {
      for (const id of scaleIds) {
        const s = scales[id];
        const ans = answers[id];

        const scoreValues = Object.fromEntries(
          Object.entries(ans).map(([qId, optIndex]) => [
            qId,
            s.questions.find(q => q.id === qId)!.options[optIndex as number].value
          ])
        );

        const score = s.calculateScore(scoreValues);
        const interpretation = s.interpretScore(score);

        await addDoc(collection(db, 'assessments'), {
          userId: currentUser.uid,
          scaleId: s.id,
          scaleTitle: s.shortTitle,
          category: s.category,
          score,
          severity: interpretation.severity,
          description: interpretation.description,
          answers: scoreValues, // Save actual values to firebase
          createdAt: serverTimestamp()
        });

        finalResults.push({ scaleId: id, score, interpretation });
      }

      setAllResults(finalResults);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("Error saving multi-assessments:", error);
      alert("保存结果时出错，请重试。");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => currentIndex > 0 ? setCurrentIndex(prev => prev - 1) : navigate(-1)}
          className="flex items-center text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft size={18} className="mr-1" /> {currentIndex > 0 ? '上一量表' : '取消测评'}
        </button>
        <div className="text-sm font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
          进度: {currentIndex + 1} / {scaleIds.length}
        </div>
      </div>
      
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">{scale.title}</h1>
        <p className="text-slate-500">{scale.description}</p>
      </div>

      <div className="space-y-8">
        {scale.questions.map((q, index) => {
          const isPreviousAnswered = index === 0 || currentAnswers[scale.questions[index - 1].id] !== undefined;

          return (
            <div key={q.id} className={cn(
              "bg-white rounded-2xl p-6 shadow-sm border transition-opacity",
              isPreviousAnswered ? "border-slate-200 opacity-100" : "border-slate-200 opacity-40"
            )}>
              <h3 className="text-lg font-medium text-slate-800 mb-4">{q.text}</h3>
              {q.text.includes('BMI') && <BmiHelper />}
              <div className="space-y-2">
                {q.options.map((opt, optIndex) => {
                  const isSelected = currentAnswers[q.id] === optIndex;
                  return (
                    <button
                      key={optIndex}
                      disabled={!isPreviousAnswered}
                      onClick={() => handleOptionSelect(q.id, optIndex)}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-xl border transition-all",
                        isSelected 
                          ? "bg-indigo-50 border-indigo-200 text-indigo-700" 
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50",
                        !isPreviousAnswered && "cursor-not-allowed hover:bg-white"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span>{opt.label}</span>
                        {isSelected && <CheckCircle2 size={18} className="text-indigo-600" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex justify-end">
        <button
          onClick={handleNextOrSubmit}
          disabled={!isCurrentComplete || isSubmitting}
          className={cn(
            "px-8 py-4 rounded-xl font-medium transition-all shadow-sm text-lg",
            isCurrentComplete && !isSubmitting
              ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          )}
        >
          {isSubmitting ? '提交中...' : (isLastScale ? '完成所有测评' : '继续下一个量表')}
        </button>
      </div>
    </div>
  );
}
