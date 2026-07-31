import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { checkIn } from '../api';

export default function CheckIn() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [exercise, setExercise] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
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
    if (!file) return setError('Please upload a photo.');

    setLoading(true);
    setError('');
    setSuccess(null);

    try {
      const result = await checkIn(file, exercise);
      setSuccess(result.data);
      setFile(null);
      setPreview(null);
      setExercise('');
    } catch (err) {
      setError(err.message || 'Check-in failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-md mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-text-primary">Check-In</h1>
        <p className="mt-1 text-sm text-text-tertiary">
          Log your gym attendance with a quick photo.
        </p>
      </div>

      {/* Success */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-start gap-3 px-4 py-3 bg-success-muted border border-success/20 rounded-card"
        >
          <CheckCircle2 className="w-5 h-5 text-success-text flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-text-primary">Check-in recorded</p>
            <p className="text-xs text-text-tertiary mt-0.5">
              {new Date(success.timestamp).toLocaleString()} — {success.exercise}
            </p>
          </div>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Photo
          </label>
          <div
            className={`border rounded-card p-6 text-center cursor-pointer transition-all duration-200 ${
              preview
                ? 'border-accent bg-accent-muted'
                : 'border-border bg-surface-1 hover:border-border-strong'
            }`}
            onClick={() => document.getElementById('checkin-file').click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') document.getElementById('checkin-file').click();
            }}
            role="button"
            tabIndex={0}
            aria-label="Upload check-in photo"
          >
            {preview ? (
              <div>
                <img
                  src={preview}
                  alt="Check-in preview"
                  className="max-h-48 mx-auto rounded-md"
                />
                <p className="mt-3 text-xs text-text-muted">Click to change</p>
              </div>
            ) : (
              <div className="py-4">
                <Camera className="w-6 h-6 text-text-muted mx-auto mb-3" />
                <p className="text-sm font-medium text-text-secondary">
                  Take a selfie or upload
                </p>
                <p className="mt-1 text-xs text-text-muted">
                  Quick snap to log your visit
                </p>
              </div>
            )}
          </div>
          <input
            id="checkin-file"
            type="file"
            accept="image/*"
            capture="user"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* Exercise (optional) */}
        <div>
          <label htmlFor="checkin-exercise" className="block text-sm font-medium text-text-secondary mb-2">
            Workout focus <span className="text-text-muted font-normal">(optional)</span>
          </label>
          <input
            id="checkin-exercise"
            type="text"
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
            placeholder="e.g., Legs, Upper body, Cardio"
            className="w-full px-4 py-2.5 bg-surface-1 border border-border rounded-card text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
          />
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
              Checking in...
            </>
          ) : (
            'Check In'
          )}
        </button>
      </form>
    </motion.div>
  );
}
