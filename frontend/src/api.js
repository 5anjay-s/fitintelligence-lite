const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function analyzeWorkout(file, exercise) {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('exercise', exercise);

  const res = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Analysis failed');
  }
  return res.json();
}

export async function checkIn(file, exercise) {
  const formData = new FormData();
  formData.append('image', file);
  if (exercise) formData.append('exercise', exercise);

  const res = await fetch(`${API_BASE}/checkin`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Check-in failed');
  }
  return res.json();
}

export async function getHistory() {
  const res = await fetch(`${API_BASE}/history`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to fetch history');
  }
  return res.json();
}
