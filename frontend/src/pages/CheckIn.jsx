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
        <h1 className="text-2xl font-semibold text-gray-900">Check-In</h1>
        <p className="mt-1 text-sm text-gray-500">
          Log your gym attendance with a quick photo.
        </p>
      </div>

      {/* Success */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-start gap-3 px-4 py-3 bg-green-50 border border-green-100 rounded-card"
        >
          <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-900">Check-in recorded</p>
            <p className="text-xs text-gray-500 mt-0.5">
              {new Date(success.timestamp).toLocaleString()} — {success.exercise}
            </p>
          </div>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Photo
          </label>
          <div
            className={`border rounded-card p-6 text-center cursor-pointer transition-colors ${
              preview
                ? 'border-accent bg-blue-50/30'
                : 'border-gray-200 bg-white hover:border-gray-300'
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
                <p className="mt-3 text-xs text-gray-500">Click to change</p>
              </div>
            ) : (
              <div className="py-4">
                <Camera className="w-6 h-6 text-gray-400 mx-auto mb-3" />
                <p className="text-sm font-medium text-gray-700">
                  Take a selfie or upload
                </p>
                <p className="mt-1 text-xs text-gray-400">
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
          <label htmlFor="checkin-exercise" className="block text-sm font-medium text-gray-700 mb-2">
            Workout focus <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input
            id="checkin-exercise"
            type="text"
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
            placeholder="e.g., Legs, Upper body, Cardio"
            className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-card text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-100 rounded-card text-sm text-error">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-5 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
