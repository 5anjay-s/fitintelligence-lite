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
        <Loader2 className="w-5 h-5 text-text-muted animate-spin" />
        <span className="ml-2 text-sm text-text-tertiary">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <p className="text-sm text-error-text mb-4">{error}</p>
        <button
          onClick={fetchHistory}
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-hover transition-colors"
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
          <h1 className="text-2xl font-semibold text-text-primary">History</h1>
          <p className="mt-1 text-sm text-text-tertiary">{stats.total} records</p>
        </div>
        <button
          onClick={fetchHistory}
          className="p-2 rounded-lg border border-border bg-surface-2 text-text-muted hover:text-text-secondary hover:bg-surface-3 transition-colors"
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
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by exercise or date..."
            className="w-full pl-9 pr-4 py-2 bg-surface-1 border border-border rounded-card text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
            aria-label="Search records"
          />
        </div>
        <div className="flex gap-1 p-1 bg-surface-2 border border-border rounded-card">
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
                  ? 'bg-surface-4 text-text-primary'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-surface-1 border border-border rounded-card">
          <p className="text-sm text-text-tertiary">
            {records.length === 0
              ? 'No records yet. Start by analyzing a workout.'
              : 'No records match your search.'}
          </p>
        </div>
      ) : (
        <div className="bg-surface-1 border border-border rounded-card shadow-card overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[1fr_100px_80px_140px] gap-4 px-5 py-3 bg-surface-2 border-b border-border">
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">Exercise</span>
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">Type</span>
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">Score</span>
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider text-right">Date</span>
          </div>

          {/* Rows */}
          {filtered.map((record, i) => (
            <div
              key={record.id}
              className={`grid grid-cols-[1fr_100px_80px_140px] gap-4 px-5 py-3 items-center border-b border-border-subtle last:border-0 ${
                i % 2 === 1 ? 'bg-surface-0/50' : ''
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 ${
                  record.type === 'analysis' ? 'bg-accent-muted' : 'bg-success-muted'
                }`}>
                  {record.type === 'analysis' ? (
                    <Target className="w-3.5 h-3.5 text-accent-text" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 text-success-text" />
                  )}
                </div>
                <span className="text-sm font-medium text-text-primary capitalize truncate">
                  {record.exercise}
                </span>
              </div>

              <span className={`text-xs font-medium px-2 py-0.5 rounded-md w-fit ${
                record.type === 'analysis'
                  ? 'bg-accent-muted text-accent-text'
                  : 'bg-success-muted text-success-text'
              }`}>
                {record.type === 'analysis' ? 'Analysis' : 'Check-in'}
              </span>

              <div>
                {record.type === 'analysis' && record.score != null ? (
                  <span className={`text-sm font-semibold ${
                    record.score >= 7 ? 'text-success-text' : record.score >= 4 ? 'text-warning-text' : 'text-error-text'
                  }`}>
                    {record.score}/10
                  </span>
                ) : (
                  <span className="text-xs text-text-muted">—</span>
                )}
              </div>

              <span className="text-xs text-text-tertiary text-right">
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
    <div className="bg-surface-1 border border-border rounded-card p-4 shadow-card">
      <p className="text-xs text-text-muted mb-1">{label}</p>
      <p className="text-xl font-semibold text-text-primary">{value}</p>
    </div>
  );
}
