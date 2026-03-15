import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStudentHubRecommendations } from '../services/studentHubAI';
import { useTheme } from '../contexts/ThemeContext';

const quickPrompts = [
  'Cheap PG near IIT Bombay under 8000',
  'Laundry near VIT Vellore',
  'Best cafes near Delhi University',
  'Mess near Graphic Era University',
];

function AIChatWidget() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');

  const result = useMemo(() => {
    if (!submittedQuery.trim()) return null;
    return getStudentHubRecommendations(submittedQuery, { limit: 4 });
  }, [submittedQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSubmittedQuery(query.trim());
  };

  return (
    <div className="fixed bottom-20 right-3 sm:bottom-6 sm:right-6 z-[70]">
      {open && (
        <div
          className="w-[calc(100vw-1.5rem)] sm:w-[min(92vw,380px)] max-h-[62vh] sm:max-h-[70vh] rounded-2xl border shadow-2xl overflow-hidden mb-3"
          style={{
            backgroundColor: isDark ? '#0f1528' : '#ffffff',
            borderColor: isDark ? 'rgba(148, 163, 184, 0.24)' : 'rgba(148, 163, 184, 0.3)',
            boxShadow: isDark
              ? '0 18px 40px rgba(2, 6, 23, 0.6)'
              : '0 18px 40px rgba(15, 23, 42, 0.16)',
          }}
        >
          <div className="px-4 py-3 border-b flex items-center justify-between"
            style={{
              borderColor: isDark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(148, 163, 184, 0.25)',
              background: isDark
                ? 'linear-gradient(120deg, rgba(79,70,229,0.3), rgba(147,51,234,0.2))'
                : 'linear-gradient(120deg, rgba(37,99,235,0.14), rgba(14,116,144,0.12))',
            }}
          >
            <div>
              <p className="text-sm font-bold" style={{ color: isDark ? '#f8fafc' : '#0f172a' }}>StudentHub AI</p>
              <p className="text-xs" style={{ color: isDark ? 'rgba(226,232,240,0.8)' : '#475569' }}>Smart campus guide</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ color: isDark ? '#e2e8f0' : '#334155' }}
              aria-label="Close chatbot"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="p-4 overflow-y-auto max-h-[42vh] space-y-3" style={{ backgroundColor: isDark ? '#0b1220' : '#f8fafc' }}>
            {!result && (
              <>
                <p className="text-sm" style={{ color: isDark ? '#cbd5e1' : '#334155' }}>
                  Ask for PGs, cafes, mess, laundry, medical stores and more near your college.
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => {
                        setQuery(prompt);
                        setSubmittedQuery(prompt);
                      }}
                      className="px-2.5 py-1.5 rounded-lg text-xs border"
                      style={{
                        color: isDark ? '#cbd5e1' : '#334155',
                        borderColor: isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(148, 163, 184, 0.35)',
                        backgroundColor: isDark ? 'rgba(30, 41, 59, 0.6)' : '#ffffff',
                      }}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </>
            )}

            {result && (
              <>
                <div className="rounded-xl px-3 py-2" style={{ backgroundColor: isDark ? '#1e293b' : '#ffffff' }}>
                  <p className="text-xs" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>You asked</p>
                  <p className="text-sm font-medium" style={{ color: isDark ? '#f8fafc' : '#0f172a' }}>{submittedQuery}</p>
                </div>

                <p className="text-sm font-semibold" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>{result.heading}</p>
                {result.summary && (
                  <p className="text-xs leading-relaxed" style={{ color: isDark ? '#cbd5e1' : '#475569' }}>
                    {result.summary}
                  </p>
                )}

                <div className="space-y-2">
                  {result.recommendations.map((item) => (
                    <article
                      key={`${item.serviceName}-${item.contactInformation}`}
                      className="rounded-xl border p-3"
                      style={{
                        borderColor: isDark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(148, 163, 184, 0.25)',
                        backgroundColor: isDark ? '#111827' : '#ffffff',
                      }}
                    >
                      <p className="text-sm font-bold" style={{ color: isDark ? '#f8fafc' : '#0f172a' }}>{item.serviceName}</p>
                      <p className="text-xs mt-0.5" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                        {item.category} | {item.price} | {item.distanceFromCollege} | Rating {item.rating}
                      </p>
                      <p className="text-xs mt-1" style={{ color: isDark ? '#a5b4fc' : '#4f46e5' }}>
                        Contact: {item.phone}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                        Timing: {item.openingHours}
                      </p>
                      <p className="text-xs mt-1 line-clamp-2" style={{ color: isDark ? '#cbd5e1' : '#334155' }}>
                        {item.shortDescription}
                      </p>
                    </article>
                  ))}
                </div>

                {result.followUpPrompts?.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-semibold" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                      Try asking
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {result.followUpPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => {
                            setQuery(prompt);
                            setSubmittedQuery(prompt);
                          }}
                          className="px-2.5 py-1.5 rounded-lg text-xs border"
                          style={{
                            color: isDark ? '#cbd5e1' : '#334155',
                            borderColor: isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(148, 163, 184, 0.35)',
                            backgroundColor: isDark ? 'rgba(30, 41, 59, 0.6)' : '#ffffff',
                          }}
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => navigate('/assistant')}
                  className="w-full mt-1 px-3 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                >
                  Open Full AI Assistant
                </button>
              </>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-3 border-t" style={{ borderColor: isDark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(148, 163, 184, 0.25)' }}>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask StudentHub AI..."
                className="flex-1 px-3 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                style={{
                  backgroundColor: isDark ? '#0b1220' : '#ffffff',
                  borderColor: isDark ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.35)',
                  color: isDark ? '#f8fafc' : '#0f172a',
                }}
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-center"
                aria-label="Send query"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group flex items-center justify-center rounded-full w-10 h-10 sm:w-11 sm:h-11 text-white shadow-2xl"
        style={{
          background: 'linear-gradient(110deg, #2563eb 0%, #7c3aed 100%)',
          boxShadow: isDark ? '0 14px 30px rgba(37,99,235,0.35)' : '0 14px 30px rgba(37,99,235,0.28)',
        }}
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-4l-4 4v-4z" />
        </svg>
      </button>
    </div>
  );
}

export default AIChatWidget;
