import { Shield, Sparkles, FileText, MessageSquare, BarChart3, Lock, Zap, Brain } from 'lucide-react';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';
import { Page } from '../types';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"></div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDU5LDEzMCwyNDYsMC4xKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="relative z-10 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-300">Powered by Advanced AI</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Nirakshak AI
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
              Intelligent Legal Assistance & FIR Automation System
            </p>

            <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
              Revolutionizing law enforcement with AI-powered incident analysis, automated FIR generation,
              and intelligent legal knowledge retrieval.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => onNavigate('dashboard')} size="lg" icon={Zap}>
                Launch Dashboard
              </Button>
              <Button onClick={() => onNavigate('fir-generator')} variant="outline" size="lg" icon={FileText}>
                Generate FIR
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <FeatureCard
              icon={Brain}
              title="AI Analysis"
              description="Intelligent entity extraction and incident classification"
              color="blue"
            />
            <FeatureCard
              icon={FileText}
              title="FIR Automation"
              description="Auto-generate structured FIR drafts with IPC suggestions"
              color="cyan"
            />
            <FeatureCard
              icon={MessageSquare}
              title="Legal Assistant"
              description="RAG-powered chatbot for legal knowledge retrieval"
              color="purple"
            />
            <FeatureCard
              icon={BarChart3}
              title="Risk Analytics"
              description="Real-time risk assessment and severity visualization"
              color="pink"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <GlassCard className="p-8" neonAccent>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-blue-500/20">
                  <Sparkles className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">Multi-Modal Input</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Support for text, voice, and PDF document uploads. Process incidents through multiple channels
                with intelligent parsing and extraction.
              </p>
            </GlassCard>

            <GlassCard className="p-8" neonAccent>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-cyan-500/20">
                  <Lock className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">Secure & Compliant</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Enterprise-grade security with role-based access control. All data encrypted and
                compliant with law enforcement standards.
              </p>
            </GlassCard>

            <GlassCard className="p-8" neonAccent>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-purple-500/20">
                  <Shield className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">AI-Powered Insights</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Advanced machine learning models for incident classification, IPC section prediction,
                and legal precedent matching.
              </p>
            </GlassCard>
          </div>

          <GlassCard className="p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Workflow?
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join law enforcement agencies across the country in leveraging AI for faster,
              more accurate incident processing and FIR generation.
            </p>
            <Button onClick={() => onNavigate('dashboard')} size="lg" icon={Shield}>
              Get Started Now
            </Button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  color: 'blue' | 'cyan' | 'purple' | 'pink';
}

function FeatureCard({ icon: Icon, title, description, color }: FeatureCardProps) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    cyan: 'from-cyan-500 to-cyan-600',
    purple: 'from-purple-500 to-purple-600',
    pink: 'from-pink-500 to-pink-600'
  };

  return (
    <GlassCard className="p-6 text-center" hover>
      <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center shadow-lg`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400">{description}</p>
    </GlassCard>
  );
}
