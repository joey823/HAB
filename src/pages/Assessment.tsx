import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { scales } from '../data/scales';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ArrowLeft, CheckCircle2, AlertTriangle, Info, HeartPulse, Activity } from 'lucide-react';
import { cn } from '../lib/utils';
import { ScaleCategory } from '../data/scales/types';
import { BmiHelper } from '../components/BmiHelper';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null, auth: any) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function getRecommendations(category: ScaleCategory, severityText: string): string[] {
  const isOk = severityText.includes('好') || severityText.includes('无') || severityText.includes('正常') || severityText.includes('尚可') || severityText.includes('低');
  
  if (isOk) {
    return [
      "继续保持良好的作息习惯。",
      "定期进行适度的身体锻炼，有助于维持深睡眠。",
      "睡前避免摄入咖啡因及酒精等刺激性物质。"
    ];
  }

  // Categories targeting specific issues
  switch (category) {
    case 'insomnia':
      return [
        "建议建立固定的起床和睡觉时间，即使在周末也不要轻易改变。",
        "睡前1小时避免使用电子屏幕，可尝试阅读或冥想。",
        "如果躺在床上20分钟仍无法入睡，请离开卧室做些放松的事。",
        "严重失眠建议到睡眠医学专科就诊，考虑接受CBT-I（认知行为疗法）。"
      ];
    case 'sleepiness':
      return [
        "白天过度嗜睡可能是夜间睡眠不足或存在睡眠呼吸暂停的信号。",
        "避免在驾驶或操作危险机械前产生困倦感，如有需要请及时轮换或休息。",
        "建议进行夜间多导睡眠监测 (PSG) 排除器质性睡眠障碍。"
      ];
    case 'osa':
      return [
        "存在较高的睡眠呼吸暂停风险，强烈建议前往医院完成睡眠监测 (PSG)。",
        "可尝试侧卧睡眠，这有助于减轻气道阻塞。",
        "如伴有体重超标，建议积极控制体重，能显著改善呼吸暂停症状。",
        "切勿在睡前饮酒或服用镇静药物，可能会加重气道塌陷。"
      ];
    case 'rls':
      return [
        "建议进行血清铁蛋白检测，缺铁是不宁腿常见的诱发因素之一。",
        "睡前可以通过温水泡脚或对腿部进行轻柔按摩缓解不适。",
        "避免睡前摄入咖啡因、尼古丁等刺激物质。",
        "如症状频繁影响睡眠，建议咨询神经内科医生获取药物干预建议。"
      ];
    case 'circadian':
      return [
        "尝试在早晨固定时间接受充足阳光照射，以重塑生物钟节律。",
        "晚间提前调暗室内光线，减少蓝光暴露有助于褪黑素自然分泌。",
        "倒班或跨时区旅行后，谨慎使用褪黑素补充剂辅助调整作息。",
        "避免在休息日发生过度\"补觉\"（比平时晚起2小时以上），以免加重节律紊乱。"
      ];
    case 'cognition':
      return [
        "过度担心失眠往往会加剧失眠本身，尝试接纳睡眠状态的起伏。",
        "睡前进行渐进性肌肉放松或正念冥想，帮助清空繁杂思绪。",
        "如果情绪低落或高度焦虑持续超过两周，请寻求专业心理医生的支持。",
        "请记住：短期的睡眠不佳不会立刻摧毁您的健康，打破对睡眠的灾难化想象。"
      ];
    default:
      return [
        "请根据测评结果，如有严重不适，及时向专业医师咨询。",
        "关注自身症状的日常变化，推荐结合睡眠日记作进一步观察。",
        "保持卧室环境的舒适、安静与黑暗。"
      ];
  }
}

function GaugeChart({ score, maxScore, colorClass }: { score: number, maxScore: number, colorClass: string }) {
  const percentage = Math.min(100, Math.max(0, (score / (maxScore || 1)) * 100));
  const radius = 54;
  const circumference = Math.PI * radius; 
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  let colorStroke = "#22c55e"; // green-500
  if (colorClass.includes("yellow") || colorClass.includes("orange")) colorStroke = "#f59e0b"; // amber-500
  if (colorClass.includes("red")) colorStroke = "#ef4444"; // red-500

  return (
    <div className="relative w-48 h-28 mx-auto flex flex-col items-center justify-end overflow-hidden">
      <svg className="w-full h-full transform -rotate-180" viewBox="0 0 120 60">
        <path
          d="M 6 60 A 54 54 0 0 1 114 60"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 6 60 A 54 54 0 0 1 114 60"
          fill="none"
          stroke={colorStroke}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-end bottom-0 mb-2">
        <span className="text-4xl font-extrabold text-slate-800 leading-none">{score}</span>
        <span className="text-xs text-slate-400 mt-1 font-medium">/ {maxScore}</span>
      </div>
    </div>
  );
}

function AssessmentResultView({ scale, result, onHistory, onHome }: { scale: any, result: any, onHistory: () => void, onHome: () => void }) {
  const maxScore = scale.questions.reduce((acc: number, q: any) => {
    return acc + Math.max(...q.options.map((o: any) => o.value));
  }, 0);

  const recommendations = getRecommendations(scale.category, result.interpretation.severity);

  return (
    <div className="max-w-3xl mx-auto px-4 pb-12">
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-br from-indigo-50 to-white px-8 py-10 text-center border-b border-slate-100">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white shadow-sm border border-indigo-100 text-indigo-600 rounded-2xl mb-6">
            <CheckCircle2 size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">测评完成</h2>
          <p className="text-slate-500 font-medium">{scale.title}</p>
        </div>

        {/* Score & Interpretation */}
        <div className="px-8 py-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col items-center">
            <div className="text-sm font-semibold tracking-wide uppercase text-slate-400 mb-6 flex items-center">
              <Activity size={16} className="mr-1" />
              综合得分
            </div>
            <GaugeChart score={result.score} maxScore={maxScore} colorClass={result.interpretation.color} />
          </div>

          <div className="flex flex-col justify-center">
            <div className={cn(
              "inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold mb-3 w-fit",
              result.interpretation.color.includes("red") ? "bg-red-50 text-red-700" :
              result.interpretation.color.includes("orange") || result.interpretation.color.includes("yellow") ? "bg-amber-50 text-amber-700" :
              "bg-green-50 text-green-700"
            )}>
              {result.interpretation.color.includes("green") ? <CheckCircle2 size={16} className="mr-1" /> : <AlertTriangle size={16} className="mr-1" />}
              {result.interpretation.severity}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">解读结果</h3>
            <p className="text-slate-600 leading-relaxed">
              {result.interpretation.description}
            </p>
          </div>
        </div>

        <div className="h-px bg-slate-100 mx-8"></div>

        {/* Recommendations */}
        <div className="px-8 py-10 bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
            <HeartPulse size={20} className="mr-2 text-rose-500" />
            针对性建议
          </h3>
          <ul className="space-y-4">
            {recommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed pt-0.5">{rec}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="p-8 bg-white border-t border-slate-100 flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onHistory}
            className="px-6 py-3.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors w-full sm:w-auto"
          >
            查看历史记录
          </button>
          <button 
            onClick={onHome}
            className="px-6 py-3.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm w-full sm:w-auto"
          >
            返回首页
          </button>
        </div>

      </div>
    </div>
  );
}

export default function Assessment() {
  const { scaleId } = useParams<{ scaleId: string }>();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const scale = scaleId ? scales[scaleId] : null;

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ score: number; interpretation: any } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!scale) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">未找到该量表</h2>
        <button onClick={() => navigate('/')} className="text-indigo-600 hover:underline">返回首页</button>
      </div>
    );
  }

  const handleOptionSelect = (questionId: string, optIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: optIndex }));
  };

  const isComplete = scale.questions.every(q => answers[q.id] !== undefined);

  const handleSubmit = async () => {
    if (!isComplete || !currentUser) return;
    
    setIsSubmitting(true);
    
    const scoreValues = Object.fromEntries(
      Object.entries(answers).map(([qId, optIndex]) => [
        qId,
        scale.questions.find(q => q.id === qId)!.options[optIndex as number].value
      ])
    );

    const score = scale.calculateScore(scoreValues);
    const interpretation = scale.interpretScore(score);
    
    try {
      const path = 'assessments';
      await addDoc(collection(db, path), {
        userId: currentUser.uid,
        scaleId: scale.id,
        scaleTitle: scale.shortTitle,
        category: scale.category,
        score,
        severity: interpretation.severity,
        description: interpretation.description,
        answers: scoreValues, // Save actual values to firebase
        createdAt: serverTimestamp()
      }).catch(err => handleFirestoreError(err, OperationType.CREATE, path, { currentUser }));
      
      setResult({ score, interpretation });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("Error saving assessment:", error);
      alert("保存结果时出错，请重试。");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (result) {
    return <AssessmentResultView 
             scale={scale} 
             result={result} 
             onHistory={() => navigate('/history')} 
             onHome={() => navigate('/')} 
           />;
  }

  return (
    <div className="max-w-3xl mx-auto pb-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors"
      >
        <ArrowLeft size={18} className="mr-1" /> 返回
      </button>
      
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">{scale.title}</h1>
        <p className="text-slate-500">{scale.description}</p>
      </div>

      <div className="space-y-8">
        {scale.questions.map((q, index) => {
          const isPreviousAnswered = index === 0 || answers[scale.questions[index - 1].id] !== undefined;
          
          return (
            <div key={q.id} className={cn(
              "bg-white rounded-2xl p-6 shadow-sm border transition-opacity",
              isPreviousAnswered ? "border-slate-200 opacity-100" : "border-slate-200 opacity-40"
            )}>
              <h3 className="text-lg font-medium text-slate-800 mb-4">{q.text}</h3>
              {q.text.includes('BMI') && <BmiHelper />}
              <div className="space-y-2">
                {q.options.map((opt, optIndex) => {
                  const isSelected = answers[q.id] === optIndex;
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
          onClick={handleSubmit}
          disabled={!isComplete || isSubmitting}
          className={cn(
            "px-8 py-3 rounded-xl font-medium transition-all shadow-sm",
            isComplete && !isSubmitting
              ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          )}
        >
          {isSubmitting ? '提交中...' : '提交测评'}
        </button>
      </div>
    </div>
  );
}
