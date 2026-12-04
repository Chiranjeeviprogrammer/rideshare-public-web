// Public Website API Client

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

async function fetchJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  const response = await fetch(`${API_BASE}${url}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data as T;
}

export const publicApi = {
  getSettings: () => fetchJson<any>('/public/settings'),
  getStats: () => fetchJson<any>('/public/stats'),
  getFaqs: () => fetchJson<any[]>('/public/faqs'),
  submitContact: (payload: { name: string; email: string; phone?: string; category?: string; subject: string; message: string }) =>
    fetchJson<any>('/public/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getAvailableRides: () => fetchJson<any[]>('/rides'),
  joinWaitlist: (payload: { name?: string; email: string; phone?: string; city?: string; role: string; consent?: boolean }) =>
    fetchJson<any>('/public/waitlist', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  unsubscribe: (token: string, reason?: string) =>
    fetchJson<any>('/public/unsubscribe', {
      method: 'POST',
      body: JSON.stringify({ token, reason }),
    }),
};
