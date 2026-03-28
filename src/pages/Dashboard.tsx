import { FileText, MessageSquare, BarChart3, TrendingUp, AlertCircle, CheckCircle, Clock, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { Page } from '../types';

interface DashboardProps {
  onNavigate: (page: Page) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Officer Dashboard</h1>
          <p className="text-gray-400">Welcome back, Officer Sharma</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={FileText}
            label="Total FIRs"
            value="127"
            trend="+12%"
            color="blue"
          />
          <StatCard
            icon={Clock}
            label="Pending Cases"
            value="23"
            trend="-5%"
            color="yellow"
          />
          <StatCard
            icon={CheckCircle}
            label="Resolved"
            value="104"
            trend="+8%"
            color="green"
          />
          <StatCard
            icon={AlertCircle}
            label="High Priority"
            value="8"
            trend="+2"
            color="red"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <GlassCard className="lg:col-span-2 p-6" neonAccent>
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              Quick Actions
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <ActionCard
                icon={FileText}
                title="Generate FIR"
                description="Create new FIR with AI assistance"
                onClick={() => onNavigate('fir-generator')}
                gradient="from-blue-500 to-cyan-500"
              />
              <ActionCard
                icon={MessageSquare}
                title="Legal Assistant"
                description="Ask legal questions to AI"
                onClick={() => onNavigate('chat')}
                gradient="from-purple-500 to-pink-500"
              />
              <ActionCard
                icon={BarChart3}
                title="Risk Analytics"
                description="View incident risk analysis"
                onClick={() => onNavigate('analytics')}
                gradient="from-cyan-500 to-blue-500"
              />
              <ActionCard
                icon={TrendingUp}
                title="View Reports"
                description="Access detailed reports"
                onClick={() => {}}
                gradient="from-pink-500 to-purple-500"
              />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Recent Activity</h2>
            <div className="space-y-4">
              <ActivityItem
                title="FIR #001234 Generated"
                time="2 hours ago"
                status="success"
              />
              <ActivityItem
                title="Assault Case Analyzed"
                time="5 hours ago"
                status="info"
              />
              <ActivityItem
                title="IPC Section Query"
                time="1 day ago"
                status="info"
              />
              <ActivityItem
                title="Risk Alert: High Priority"
                time="2 days ago"
                status="warning"
              />
            </div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Pending Cases</h2>
            <div className="space-y-4">
              <CaseItem
                caseId="FIR/2024/001234"
                type="Assault"
                priority="High"
                date="2024-03-15"
              />
              <CaseItem
                caseId="FIR/2024/001233"
                type="Theft"
                priority="Medium"
                date="2024-03-14"
              />
              <CaseItem
                caseId="FIR/2024/001232"
                type="Fraud"
                priority="Medium"
                date="2024-03-13"
              />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-6">IPC Section Trends</h2>
            <div className="space-y-4">
              <TrendItem section="IPC 324" cases={45} percentage={35} />
              <TrendItem section="IPC 379" cases={32} percentage={25} />
              <TrendItem section="IPC 420" cases={28} percentage={22} />
              <TrendItem section="IPC 307" cases={22} percentage={18} />
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  trend: string;
  color: 'blue' | 'yellow' | 'green' | 'red';
}

function StatCard({ icon: Icon, label, value, trend, color }: StatCardProps) {
  const colorClasses = {
    blue: 'text-blue-400 bg-blue-500/20',
    yellow: 'text-yellow-400 bg-yellow-500/20',
    green: 'text-green-400 bg-green-500/20',
    red: 'text-red-400 bg-red-500/20'
  };

  return (
    <GlassCard className="p-6" hover>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <span className={`text-sm font-medium ${trend.includes('+') ? 'text-green-400' : 'text-red-400'}`}>
          {trend}
        </span>
      </div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <div className="text-sm text-gray-400">{label}</div>
    </GlassCard>
  );
}

interface ActionCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  onClick: () => void;
  gradient: string;
}

function ActionCard({ icon: Icon, title, description, onClick, gradient }: ActionCardProps) {
  return (
    <button
      onClick={onClick}
      className="text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
    >
      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-white font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-400">{description}</p>
    </button>
  );
}

interface ActivityItemProps {
  title: string;
  time: string;
  status: 'success' | 'info' | 'warning';
}

function ActivityItem({ title, time, status }: ActivityItemProps) {
  const statusColors = {
    success: 'bg-green-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500'
  };

  return (
    <div className="flex items-start gap-3">
      <div className={`w-2 h-2 rounded-full ${statusColors[status]} mt-2 flex-shrink-0`}></div>
      <div className="flex-1">
        <p className="text-white text-sm">{title}</p>
        <p className="text-gray-500 text-xs">{time}</p>
      </div>
    </div>
  );
}

interface CaseItemProps {
  caseId: string;
  type: string;
  priority: string;
  date: string;
}

function CaseItem({ caseId, type, priority, date }: CaseItemProps) {
  const priorityColors = {
    High: 'bg-red-500/20 text-red-400',
    Medium: 'bg-yellow-500/20 text-yellow-400',
    Low: 'bg-green-500/20 text-green-400'
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
      <div>
        <p className="text-white font-medium">{caseId}</p>
        <p className="text-sm text-gray-400">{type} - {date}</p>
      </div>
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${priorityColors[priority as keyof typeof priorityColors]}`}>
        {priority}
      </span>
    </div>
  );
}

interface TrendItemProps {
  section: string;
  cases: number;
  percentage: number;
}

function TrendItem({ section, cases, percentage }: TrendItemProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-white font-medium">{section}</span>
        <span className="text-gray-400 text-sm">{cases} cases</span>
      </div>
      <div className="w-full bg-white/5 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
