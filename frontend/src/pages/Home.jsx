import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, Cpu, BarChart3 } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-24">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center pt-12 pb-4"
      >
        <p className="text-[13px] font-medium text-accent-text mb-4 tracking-wide uppercase">
          AI-Powered Form Analysis
        </p>
        <h1 className="text-4xl md:text-[56px] font-bold text-text-primary leading-[1.1] tracking-tight max-w-3xl mx-auto">
          Better workouts through intelligent feedback
        </h1>
        <p className="mt-6 text-lg text-text-secondary max-w-xl mx-auto leading-relaxed">
          Upload a photo of your exercise form. Get instant scoring, 
          detailed feedback, and actionable improvements powered by AI.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            to="/analyze"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-hover transition-colors"
          >
            Start Analysis
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/history"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface-2 text-text-secondary text-sm font-medium rounded-lg border border-border hover:bg-surface-3 hover:text-text-primary transition-colors"
          >
            View History
          </Link>
        </div>
      </motion.section>

      {/* Features */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="grid md:grid-cols-3 gap-6"
      >
        <FeatureCard
          icon={Camera}
          title="Upload and Analyze"
          description="Take a photo of your squat, push-up, or deadlift. Our AI evaluates your posture and form in seconds."
        />
        <FeatureCard
          icon={Cpu}
          title="AI-Powered Feedback"
          description="Amazon Bedrock provides a score from 1-10 with specific strengths, mistakes, and improvement recommendations."
        />
        <FeatureCard
          icon={BarChart3}
          title="Track Your Progress"
          description="Log gym check-ins, view workout history, and monitor how your form scores improve over time."
        />
      </motion.section>

      {/* Built with */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center"
      >
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">
          Built with
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {['Amazon Bedrock', 'Amazon S3', 'DynamoDB', 'EC2', 'API Gateway', 'Amplify'].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 text-xs font-medium text-text-tertiary bg-surface-2 border border-border rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-surface-1 border border-border rounded-card p-6 shadow-card hover:shadow-card-hover hover:border-border-strong transition-all duration-200">
      <div className="w-9 h-9 rounded-lg bg-surface-3 border border-border flex items-center justify-center mb-4">
        <Icon className="w-4 h-4 text-text-secondary" />
      </div>
      <h3 className="font-semibold text-text-primary text-[15px] mb-2">{title}</h3>
      <p className="text-sm text-text-tertiary leading-relaxed">{description}</p>
    </div>
  );
}
