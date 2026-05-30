import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { format } from 'date-fns';
import { Activity, Moon, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '../lib/utils';

interface AssessmentGroup {
  timeKey: string;
  displayTime: string;
  items: any[];
}

const AssessmentCard: React.FC<{ assessment: any }> = ({ assessment }) => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-4">
        <div className={cn(
          "p-3 rounded-xl flex-shrink-0",
          assessment.category === 'sleep' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'
        )}>
          {assessment.category === 'sleep' ? <Moon size={24} /> : <Activity size={24} />}
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-800 mb-1">{assessment.scaleTitle}</h3>
          <div className="flex items-center text-xs text-slate-500 gap-3">
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {assessment.createdAt ? format(assessment.createdAt.toDate(), 'yyyy-MM-dd HH:mm') : '刚刚'}
            </span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between sm:justify-end gap-6 sm:w-auto w-full border-t sm:border-t-0 border-slate-100 pt-4 sm:pt-0">
        <div className="text-left sm:text-right">
          <div className="text-2xl font-bold text-slate-800 leading-none mb-1">{assessment.score} <span className="text-sm font-normal text-slate-500">分</span></div>
          <div className="text-sm font-medium" style={{ color: getSeverityColor(assessment.severity) }}>
            {assessment.severity}
          </div>
        </div>
      </div>
    </div>
  );
}

const AssessmentGroupView: React.FC<{ group: AssessmentGroup }> = ({ group }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isMultiple = group.items.length > 1;

  if (!isMultiple) {
    return <AssessmentCard assessment={group.items[0]} />;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-4">
      <div 
        className="p-4 bg-slate-50 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
            {group.items.length}
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-800 leading-tight">综合测评组</h3>
            <div className="flex items-center text-xs text-slate-500 mt-0.5">
              <Calendar size={13} className="mr-1" />
              {group.displayTime}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <span className="text-sm font-medium">{isExpanded ? '收起详情' : '展开详情'}</span>
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </div>
      
      {isExpanded && (
        <div className="p-4 bg-slate-50 space-y-3 border-t border-slate-200">
          {group.items.map(item => (
             <AssessmentCard key={item.id} assessment={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function History() {
  const { currentUser } = useAuth();
  const [assessmentGroups, setAssessmentGroups] = useState<AssessmentGroup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;

    const q = query(
      collection(db, 'assessments'),
      where('userId', '==', currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as any)
      }));

      // Group by time (yyyy-MM-dd HH:mm)
      const groupsMap: Record<string, any[]> = {};
      data.forEach((item: any) => {
        const timeKey = item.createdAt ? format(item.createdAt.toDate(), 'yyyy-MM-dd HH:mm') : '刚刚';
        if (!groupsMap[timeKey]) {
          groupsMap[timeKey] = [];
        }
        groupsMap[timeKey].push(item);
      });

      const groupedArray: AssessmentGroup[] = Object.keys(groupsMap).map(key => ({
        timeKey: key,
        displayTime: key,
        items: groupsMap[key]
      }));

      // Since the original data is sorted descending, we want to maintain the overall sort order based on the first item's time
      groupedArray.sort((a, b) => {
        const timeA = a.items[0].createdAt?.toMillis() || Date.now();
        const timeB = b.items[0].createdAt?.toMillis() || Date.now();
        return timeB - timeA;
      });

      setAssessmentGroups(groupedArray);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching history:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">历史记录</h1>
        <p className="text-slate-500">查看您过去的测评结果，追踪健康状态变化。</p>
      </div>

      {assessmentGroups.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm">
          <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity size={32} />
          </div>
          <h3 className="text-lg font-medium text-slate-800 mb-2">暂无记录</h3>
          <p className="text-slate-500">您还没有进行过任何测评，去首页选择一个量表开始吧。</p>
        </div>
      ) : (
        <div className="space-y-4">
          {assessmentGroups.map((group, idx) => (
            <AssessmentGroupView key={group.timeKey + idx} group={group} />
          ))}
        </div>
      )}
    </div>
  );
}

function getSeverityColor(severity: string = '') {
  if (severity.includes('好') || severity.includes('无') || severity.includes('正常') || severity.includes('低') || severity.includes('尚可')) return '#16a34a'; // green-600
  if (severity.includes('轻') || severity.includes('阈下')) return '#ca8a04'; // yellow-600
  if (severity.includes('中')) return '#ea580c'; // orange-600
  return '#dc2626'; // red-600
}
