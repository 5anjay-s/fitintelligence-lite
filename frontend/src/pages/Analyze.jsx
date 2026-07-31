import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, ChevronDown, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { analyzeWorkout } from '../api';

const exercises = [
  { id: 'squat', label: 'Squat' },
  { id: 'push-up', label: 'Push-up' },
  { id: 'deadlift', label: 'Deadlift' },
];

export default function Analyze() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [exercise, setExercise] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleFileChange(e) {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setError('');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file) return setError('Please upload a workout photo.');
    if (!exercise) return setError('Please select an exercise type.');

    setLoading(true);
    setError('');

    try {
      const result = await analyzeWorkout(file, exercise);
      navigate('/results', { state: { result: result.data } });
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-xl mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-text-primary">Analyze Workout</h1>
        <p className="mt-1 text-sm text-text-tertiary">
          Upload a photo and select your exercise for AI-powered form feedback.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Upload Area */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Photo
          </label>
          <div
            className={`relative border rounded-card p-6 text-center cursor-pointer transition-all duration-200 ${
              preview
                ? 'border-accent bg-accent-muted'
                : 'border-border bg-surface-1 hover:border-border-strong'
            }`}
            onClick={() => document.getElementById('file-input').click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') document.getElementById('file-input').click();
            }}
            role="button"
            tabIndex={0}
            aria-label="Upload workout photo"
          >
            {preview ? (
              <div>
                <img
                  src={preview}
                  alt="Workout preview"
                  className="max-h-56 mx-auto rounded-md"
                />
                <p className="mt-3 text-xs text-text-muted">Click to change file</p>
              </div>
            ) : (
              <div className="py-6">
                <Upload className="w-6 h-6 text-text-muted mx-auto mb-3" />
                <p className="text-sm font-medium text-text-secondary">
                  Click to upload
                </p>
                <p className="mt-1 text-xs text-text-muted">
                  JPEG, PNG, or WebP up to 10MB
                </p>
              </div>
            )}
          </div>
          <input
            id="file-input"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* Exercise Select */}
        <div>
          <label htmlFor="exercise-select" className="block text-sm font-medium text-text-secondary mb-2">
            Exercise
          </label>
          <div className="relative">
            <select
              id="exercise-select"
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
              className="w-full appearance-none px-4 py-2.5 bg-surface-1 border border-border rounded-card text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
            >
              <option value="">Select exercise type</option>
              {exercises.map((ex) => (
                <option key={ex.id} value={ex.id}>{ex.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-2 px-4 py-3 bg-error-muted border border-error/20 rounded-card text-sm text-error-text">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-5 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              Analyze Form
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
