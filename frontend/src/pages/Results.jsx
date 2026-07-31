import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, CheckCircle2, AlertTriangle, Lightbulb, Target } from 'lucide-react';

export default function Results() {
  const location = useLocation();
  const result = location.state?.result;

  if (!result) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <h2 className="text-xl font-semibold text-text-primary mb-2">No Results</h2>
        <p className="text-sm text-text-tertiary mb-6">
          Analyze a workout to see your results here.
        </p>
        <Link
          to="/analyze"
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-hover transition-colors"
        >
          Go to Analyze
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const { analysis, exercise, imageUrl } = result;
  const score = analysis.score;
  const scorePercent = (score / 10) * 100;

  function getScoreLabel(s) {
    if (s >= 8) return { label: 'Excellent', color: 'text-success-text' };
    if (s >= 6) return { label: 'Good', color: 'text-accent-text' };
    if (s >= 4) return { label: 'Fair', color: 'text-warning-text' };
    return { label: 'Needs Improvement', color: 'text-error-text' };
  }

  function getBarColor(s) {
    if (s >= 8) return 'bg-success';
    if (s >= 6) return 'bg-accent';
    if (s >= 4) return 'bg-warning';
    return 'bg-error';
  }

  const scoreInfo = getScoreLabel(score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-2xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link to="/analyze" className="inline-flex items-center gap-1 text-sm text-text-tertiary hover:text-text-secondary mb-2 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </Link>
          <h1 className="text-2xl font-semibold text-text-primary">Results</h1>
        </div>
        <span className="px-3 py-1 text-xs font-medium text-text-tertiary bg-surface-3 border border-border rounded-md capitalize">
          {exercise}
        </span>
      </div>

      {/* Score */}
      <div className="bg-surface-1 border border-border rounded-card p-6 shadow-card mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-text-tertiary">Overall Score</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-bold text-text-primary">{score}</span>
              <span className="text-sm text-text-muted">/10</span>
              <span className={`text-sm font-medium ${scoreInfo.color}`}>
                {scoreInfo.label}
              </span>
            </div>
          </div>
        </div>
        <div className="w-full h-2 bg-surface-3 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${scorePercent}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`h-full rounded-full ${getBarColor(score)}`}
          />
        </div>
      </div>

      {/* Image */}
      {imageUrl && (
        <div className="bg-surface-1 border border-border rounded-card p-4 shadow-card mb-6">
          <img
            src={imageUrl}
            alt="Analyzed workout"
            className="w-full max-h-60 object-contain rounded-md"
          />
        </div>
      )}

      {/* Feedback Sections */}
      <div className="space-y-4">
        <FeedbackSection
          icon={CheckCircle2}
          title="Strengths"
          items={analysis.good_points}
          iconColor="text-success-text"
          bgColor="bg-success-muted"
        />
        <FeedbackSection
          icon={AlertTriangle}
          title="Areas for Improvement"
          items={analysis.mistakes}
          iconColor="text-warning-text"
          bgColor="bg-warning-muted"
        />
        <FeedbackSection
          icon={Lightbulb}
          title="Recommendations"
          items={analysis.improvement_tips}
          iconColor="text-accent-text"
          bgColor="bg-accent-muted"
        />
        {analysis.next_workout && (
          <div className="bg-surface-1 border border-border rounded-card p-5 shadow-card">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface-3 border border-border flex items-center justify-center flex-shrink-0">
                <Target className="w-4 h-4 text-text-secondary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text-primary mb-1">Next Workout</h3>
                <p className="text-sm text-text-tertiary leading-relaxed">{analysis.next_workout}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-8">
        <Link
          to="/analyze"
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-hover transition-colors"
        >
          Analyze Another
        </Link>
        <Link
          to="/history"
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-surface-2 text-text-secondary text-sm font-medium rounded-lg border border-border hover:bg-surface-3 transition-colors"
        >
          View History
        </Link>
      </div>
    </motion.div>
  );
}

function FeedbackSection({ icon: Icon, title, items, iconColor, bgColor }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="bg-surface-1 border border-border rounded-card p-5 shadow-card">
      <div className="flex items-center gap-2.5 mb-3">
        <div className={`w-8 h-8 rounded-lg ${bgColor} flex items-center justify-center`}>
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
        <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
      </div>
      <ul className="space-y-2 pl-[42px]">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-text-tertiary leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
