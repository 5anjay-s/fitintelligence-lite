import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, CheckCircle2, AlertTriangle, Lightbulb, Target } from 'lucide-react';

export default function Results() {
  const location = useLocation();
  const result = location.state?.result;

  if (!result) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">No Results</h2>
        <p className="text-sm text-gray-500 mb-6">
          Analyze a workout to see your results here.
        </p>
        <Link
          to="/analyze"
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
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
    if (s >= 8) return { label: 'Excellent', color: 'text-success' };
    if (s >= 6) return { label: 'Good', color: 'text-accent' };
    if (s >= 4) return { label: 'Fair', color: 'text-warning' };
    return { label: 'Needs Improvement', color: 'text-error' };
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
          <Link to="/analyze" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-2 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </Link>
          <h1 className="text-2xl font-semibold text-gray-900">Results</h1>
        </div>
        <span className="px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 border border-gray-200 rounded-md capitalize">
          {exercise}
        </span>
      </div>

      {/* Score */}
      <div className="bg-white border border-gray-200 rounded-card p-6 shadow-card mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-gray-500">Overall Score</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-bold text-gray-900">{score}</span>
              <span className="text-sm text-gray-400">/10</span>
              <span className={`text-sm font-medium ${scoreInfo.color}`}>
                {scoreInfo.label}
              </span>
            </div>
          </div>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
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
        <div className="bg-white border border-gray-200 rounded-card p-4 shadow-card mb-6">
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
          iconColor="text-success"
          bgColor="bg-green-50"
          borderColor="border-green-100"
        />
        <FeedbackSection
          icon={AlertTriangle}
          title="Areas for Improvement"
          items={analysis.mistakes}
          iconColor="text-warning"
          bgColor="bg-orange-50"
          borderColor="border-orange-100"
        />
        <FeedbackSection
          icon={Lightbulb}
          title="Recommendations"
          items={analysis.improvement_tips}
          iconColor="text-accent"
          bgColor="bg-blue-50"
          borderColor="border-blue-100"
        />
        {analysis.next_workout && (
          <div className="bg-white border border-gray-200 rounded-card p-5 shadow-card">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center flex-shrink-0">
                <Target className="w-4 h-4 text-gray-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Next Workout</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{analysis.next_workout}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-8">
        <Link
          to="/analyze"
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          Analyze Another
        </Link>
        <Link
          to="/history"
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          View History
        </Link>
      </div>
    </motion.div>
  );
}

function FeedbackSection({ icon: Icon, title, items, iconColor, bgColor, borderColor }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-card p-5 shadow-card">
      <div className="flex items-center gap-2.5 mb-3">
        <div className={`w-8 h-8 rounded-lg ${bgColor} border ${borderColor} flex items-center justify-center`}>
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      </div>
      <ul className="space-y-2 pl-[42px]">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-gray-600 leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
