import { AlertTriangle, TrendingUp, Shield, Target, Activity, CheckCircle } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { riskAnalytics } from '../data/demoData';

export default function Analytics() {
  const riskPercentage = riskAnalytics.riskScore;
  const severityColor = riskPercentage >= 75 ? 'red' : riskPercentage >= 50 ? 'yellow' : 'green';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Risk Analytics</h1>
          <p className="text-gray-400">AI-Powered Incident Risk Assessment & Analysis</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <GlassCard className="lg:col-span-2 p-8" neonAccent>
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
              <Target className="w-6 h-6 text-blue-400" />
              Overall Risk Score
            </h2>

            <div className="flex items-center justify-center mb-8">
              <div className="relative w-64 h-64">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="128"
                    cy="128"
                    r="112"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="16"
                    fill="none"
                  />
                  <circle
                    cx="128"
                    cy="128"
                    r="112"
                    stroke={severityColor === 'red' ? '#ef4444' : severityColor === 'yellow' ? '#eab308' : '#22c55e'}
                    strokeWidth="16"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 112}`}
                    strokeDashoffset={`${2 * Math.PI * 112 * (1 - riskPercentage / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-6xl font-bold text-white mb-2">{riskPercentage}</div>
                  <div className="text-gray-400 text-sm">Risk Score</div>
                  <div className={`text-sm font-semibold mt-2 px-3 py-1 rounded-full ${
                    severityColor === 'red' ? 'bg-red-500/20 text-red-400' :
                    severityColor === 'yellow' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {riskAnalytics.severity.toUpperCase()}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <RiskMetric
                label="Threat Level"
                value="High"
                color="red"
                icon={AlertTriangle}
              />
              <RiskMetric
                label="Urgency"
                value="Immediate"
                color="orange"
                icon={Activity}
              />
              <RiskMetric
                label="Confidence"
                value="92%"
                color="blue"
                icon={CheckCircle}
              />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-400" />
              Case Overview
            </h2>
            <div className="space-y-4">
              <OverviewItem label="Incident Type" value="Assault with Weapon" />
              <OverviewItem label="Location Type" value="Public Place" />
              <OverviewItem label="Time of Day" value="Afternoon" />
              <OverviewItem label="Witnesses" value="3 Present" />
              <OverviewItem label="Evidence" value="Available" />
              <OverviewItem label="Medical Report" value="Submitted" />
            </div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              Risk Factors Analysis
            </h2>
            <div className="space-y-4">
              {riskAnalytics.factors.map((factor, index) => (
                <RiskFactor
                  key={index}
                  name={factor.name}
                  impact={factor.impact}
                  score={factor.score}
                />
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
              Recommendations
            </h2>
            <div className="space-y-3">
              {riskAnalytics.recommendations.map((rec, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-white/5 border border-white/10 flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-400 text-sm font-semibold">{index + 1}</span>
                  </div>
                  <p className="text-gray-300 text-sm flex-1">{rec}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <GlassCard className="p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Severity Distribution</h2>
            <div className="space-y-3">
              <SeverityBar label="Critical" percentage={15} color="red" />
              <SeverityBar label="High" percentage={35} color="orange" />
              <SeverityBar label="Medium" percentage={30} color="yellow" />
              <SeverityBar label="Low" percentage={20} color="green" />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Crime Category Breakdown</h2>
            <div className="space-y-3">
              <CategoryBar label="Violent Crimes" percentage={45} />
              <CategoryBar label="Property Crimes" percentage={30} />
              <CategoryBar label="Fraud & Cheating" percentage={15} />
              <CategoryBar label="Others" percentage={10} />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Response Status</h2>
            <div className="space-y-3">
              <StatusItem label="Immediate Action Required" count={8} color="red" />
              <StatusItem label="Under Investigation" count={15} color="yellow" />
              <StatusItem label="Pending Review" count={23} color="blue" />
              <StatusItem label="Resolved" count={104} color="green" />
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

interface RiskMetricProps {
  label: string;
  value: string;
  color: string;
  icon: React.ElementType;
}

function RiskMetric({ label, value, color, icon: Icon }: RiskMetricProps) {
  const colorClasses: Record<string, string> = {
    red: 'bg-red-500/20 text-red-400',
    orange: 'bg-orange-500/20 text-orange-400',
    blue: 'bg-blue-500/20 text-blue-400'
  };

  return (
    <div className="text-center p-4 rounded-lg bg-white/5 border border-white/10">
      <div className={`w-12 h-12 mx-auto rounded-lg ${colorClasses[color]} flex items-center justify-center mb-2`}>
        <Icon className="w-6 h-6" />
      </div>
      <p className="text-white font-semibold">{value}</p>
      <p className="text-gray-400 text-xs">{label}</p>
    </div>
  );
}

function OverviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-400 text-sm">{label}</span>
      <span className="text-white font-medium text-sm">{value}</span>
    </div>
  );
}

function RiskFactor({ name, impact, score }: { name: string; impact: string; score: number }) {
  const impactColors: Record<string, string> = {
    High: 'text-red-400',
    Medium: 'text-yellow-400',
    Low: 'text-green-400'
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-white font-medium text-sm">{name}</span>
        <span className={`text-xs font-semibold ${impactColors[impact]}`}>{impact}</span>
      </div>
      <div className="w-full bg-white/5 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${(score / 25) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}

function SeverityBar({ label, percentage, color }: { label: string; percentage: number; color: string }) {
  const colorClasses: Record<string, string> = {
    red: 'from-red-500 to-red-600',
    orange: 'from-orange-500 to-orange-600',
    yellow: 'from-yellow-500 to-yellow-600',
    green: 'from-green-500 to-green-600'
  };

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300">{label}</span>
        <span className="text-white font-medium">{percentage}%</span>
      </div>
      <div className="w-full bg-white/5 rounded-full h-2">
        <div
          className={`bg-gradient-to-r ${colorClasses[color]} h-2 rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

function CategoryBar({ label, percentage }: { label: string; percentage: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300">{label}</span>
        <span className="text-white font-medium">{percentage}%</span>
      </div>
      <div className="w-full bg-white/5 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

function StatusItem({ label, count, color }: { label: string; count: number; color: string }) {
  const colorClasses: Record<string, string> = {
    red: 'bg-red-500/20 text-red-400',
    yellow: 'bg-yellow-500/20 text-yellow-400',
    blue: 'bg-blue-500/20 text-blue-400',
    green: 'bg-green-500/20 text-green-400'
  };

  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-300 text-sm">{label}</span>
      <span className={`px-3 py-1 rounded-full text-xs font-bold ${colorClasses[color]}`}>
        {count}
      </span>
    </div>
  );
}
