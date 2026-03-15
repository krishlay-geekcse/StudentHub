import { useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getStudentHubRecommendations } from '../services/studentHubAI';
import { useTheme } from '../contexts/ThemeContext';

const starterQueries = [
  'Cheap PG near IIT Bombay under 8000',
  'Laundry near VIT Vellore',
  'Best cafes near Delhi University',
  'Mess near Graphic Era University',
  'Medical store near NIT Trichy',
];

function DetailRow({ label, value }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-wide uppercase" style={{ color: 'var(--color-text-tertiary)' }}>
        {label}
      </p>
      <p className="text-sm sm:text-base font-medium" style={{ color: 'var(--color-text-primary)' }}>
        {value || 'N/A'}
      </p>
    </div>
  );
}

function StudentHubAIPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');

  const result = useMemo(() => {
    if (!submittedQuery.trim()) return null;
    return getStudentHubRecommendations(submittedQuery, { limit: 5 });
  }, [submittedQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSubmittedQuery(query.trim());
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: isDark ? '#0a0a0f' : 'var(--color-bg-primary)' }}
    >
      <Navbar />

      <div className="fixed inset-0 pointer-events-none">
        <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl ${isDark ? 'bg-indigo-600/10' : 'bg-blue-500/10'}`} />
        <div className={`absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl ${isDark ? 'bg-purple-600/10' : 'bg-cyan-500/10'}`} />
      </div>

      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <section className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--color-text-tertiary)' }}>
            StudentHub AI
          </p>
          <h1 className="text-3xl sm:text-4xl font-black mt-2" style={{ color: 'var(--color-text-primary)' }}>
            Smart Campus Service Guide
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--color-text-secondary)' }}>
            Ask for PGs, hostels, cafes, medical stores, laundry, and more around your college.
            StudentHub AI will parse your location, category, and filters and return top matches.
          </p>
        </section>

        <section className="rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label htmlFor="ai-query" className="block text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
              Ask StudentHub AI
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="ai-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Example: Cheap PG near IIT Bombay under 8000"
                className="flex-1 px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                style={{
                  backgroundColor: 'var(--form-bg)',
                  color: 'var(--form-text)',
                  borderColor: 'var(--form-border)',
                }}
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all"
              >
                Get Recommendations
              </button>
            </div>
          </form>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--color-text-tertiary)' }}>
              Try quick prompts
            </p>
            <div className="flex flex-wrap gap-2">
              {starterQueries.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setQuery(item);
                    setSubmittedQuery(item);
                  }}
                  className="px-3 py-2 rounded-lg text-xs sm:text-sm border transition-all"
                  style={{
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-secondary)',
                    backgroundColor: 'var(--color-bg-tertiary)',
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        {result && (
          <section className="mt-8 space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
                {result.heading}
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
                Query: {submittedQuery}
              </p>
              {result.summary && (
                <p className="text-sm mt-2 max-w-3xl" style={{ color: 'var(--color-text-secondary)' }}>
                  {result.summary}
                </p>
              )}
            </div>

            {result.recommendations.length === 0 && (
              <div className="rounded-xl border p-4" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                <p style={{ color: 'var(--color-text-secondary)' }}>No matching services found in the database.</p>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              {result.recommendations.map((item) => (
                <article key={`${item.serviceName}-${item.contactInformation}`} className="rounded-2xl border p-5" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                  <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--color-text-primary)' }}>
                    {item.serviceName}
                  </h3>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <DetailRow label="Category" value={item.category} />
                    <DetailRow label="Price" value={item.price} />
                    <DetailRow label="Distance from college" value={item.distanceFromCollege} />
                    <DetailRow label="Rating" value={String(item.rating)} />
                  </div>

                  <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                    {item.shortDescription}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    <p><span className="font-semibold">Phone:</span> {item.phone}</p>
                    <p><span className="font-semibold">Timing:</span> {item.openingHours}</p>
                    <p className="sm:col-span-2"><span className="font-semibold">Address:</span> {item.address}</p>
                  </div>

                  <div className="rounded-xl px-3 py-2 text-sm" style={{ backgroundColor: 'var(--color-bg-tertiary)', color: 'var(--color-text-secondary)' }}>
                    <span className="font-semibold">Contact information:</span> {item.contactInformation}
                  </div>
                </article>
              ))}
            </div>

            {result.fallbackUsed && result.alternatives.length > 0 && (
              <div className="rounded-2xl border p-5" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--color-text-primary)' }}>
                  No exact matches found. Nearby alternatives:
                </h3>
                <div className="space-y-2">
                  {result.alternatives.map((item) => (
                    <div key={`alt-${item.serviceName}-${item.contactInformation}`} className="rounded-xl p-3" style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
                      <p className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                        {item.serviceName}
                      </p>
                      <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                        {item.category} | {item.price} | {item.distanceFromCollege} | Rating {item.rating}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.followUpPrompts?.length > 0 && (
              <div className="rounded-2xl border p-5" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--color-text-primary)' }}>
                  Try next questions
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.followUpPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => {
                        setQuery(prompt);
                        setSubmittedQuery(prompt);
                      }}
                      className="px-3 py-2 rounded-lg text-xs sm:text-sm border"
                      style={{
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text-secondary)',
                        backgroundColor: 'var(--color-bg-tertiary)',
                      }}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default StudentHubAIPage;
