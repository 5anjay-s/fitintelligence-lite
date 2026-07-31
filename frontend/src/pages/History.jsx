import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, RefreshCw, Target, CheckCircle2, Loader2 } from 'lucide-react';
import { getHistory } from '../api';

export default function History() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchHistory();
  }, []);

  async function fetchHistory() {
    setLoading(true);
    setError('');
    try {
      const result = await getHistory();
      setRecords(result.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load history.');
    } finally {
      setLoading(false);
    }
  }

  const filtered = useMemo(() => {
    let items = records;
    if (filter !== 'all') {
      items = items.filter((r) => r.type === filter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (r) => r.exercise?.toLowerCase().includes(q) || r.date?.toLowerCase().includes(q)
      );
    }
    return items;
  }, [records, filter, search]);

  const stats = useMemo(() => {
    const analyses = records.filter((r) => r.type === 'analysis');
    const checkins = records.filter((r) => r.type === 'checkin');
    const scores = analyses.filter((r) => r.score != null).map((r) => r.score);
    const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '—';
    return { total: records.length, analyses: analyses.length, checkins: checkins.length, avg };
  }, [records]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
        <span className="ml-2 text-sm text-gray-500">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <p className="text-sm text-error mb-4">{error}</p>
        <button
          onClick={fetchHistory}
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Retry
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">History</h1>
          <p className="mt-1 text-sm text-gray-500">{stats.total} records</p>
        </div>
        <button
          onClick={fetchHistory}
          className="p-2 rounded-lg border border-gray-200 bg-white text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors shadow-card"
          aria-label="Refresh"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Stats */}
      {records.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          <StatCard label="Analyses" value={stats.analyses} />
          <StatCard label="Check-ins" value={stats.checkins} />
          <StatCard label="Avg Score" value={stats.avg} />
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by exercise or date..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-card text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
            aria-label="Search records"
          />
        </div>
        <div className="flex gap-1 p-1 bg-gray-100 rounded-card">
          {[
            { id: 'all', label: 'All' },
            { id: 'analysis', label: 'Analysis' },
            { id: 'checkin', label: 'Check-in' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                filter === f.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white border border-gray-200 rounded-card">
          <p className="text-sm text-gray-500">
            {records.length === 0
              ? 'No records yet. Start by analyzing a workout.'
              : 'No records match your search.'}
          </p>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-card shadow-card overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[1fr_100px_80px_140px] gap-4 px-5 py-3 bg-gray-50 border-b border-gray-200">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Exercise</span>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Type</span>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Score</span>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider text-right">Date</span>
          </div>

          {/* Rows */}
          {filtered.map((record, i) => (
            <div
              key={record.id}
              className={`grid grid-cols-[1fr_100px_80px_140px] gap-4 px-5 py-3 items-center border-b border-gray-100 last:border-0 ${
                i % 2 === 1 ? 'bg-gray-50/50' : ''
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 ${
                  record.type === 'analysis' ? 'bg-blue-50 border border-blue-100' : 'bg-green-50 border border-green-100'
                }`}>
                  {record.type === 'analysis' ? (
                    <Target className="w-3.5 h-3.5 text-accent" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                  )}
                </div>
                <span className="text-sm font-medium text-gray-900 capitalize truncate">
                  {record.exercise}
                </span>
              </div>

              <span className={`text-xs font-medium px-2 py-0.5 rounded-md w-fit ${
                record.type === 'analysis'
                  ? 'bg-blue-50 text-accent border border-blue-100'
                  : 'bg-green-50 text-success border border-green-100'
              }`}>
                {record.type === 'analysis' ? 'Analysis' : 'Check-in'}
              </span>

              <div>
                {record.type === 'analysis' && record.score != null ? (
                  <span className={`text-sm font-semibold ${
                    record.score >= 7 ? 'text-success' : record.score >= 4 ? 'text-warning' : 'text-error'
                  }`}>
                    {record.score}/10
                  </span>
                ) : (
                  <span className="text-xs text-gray-400">—</span>
                )}
              </div>

              <span className="text-xs text-gray-500 text-right">
                {new Date(record.timestamp).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white border border-gray-200 rounded-card p-4 shadow-card">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-xl font-semibold text-gray-900">{value}</p>
    </div>
  );
}
