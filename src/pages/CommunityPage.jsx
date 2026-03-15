import { useMemo, useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../contexts/AuthContext';
import { DEMO_SERVICES } from '../constants/serviceData';

const COMMUNITY_STORAGE_KEY = 'studenthub_community_posts';

function formatDateLabel(isoDate) {
  try {
    const date = new Date(isoDate);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return 'Recently';
  }
}

function getStars(rating) {
  const value = Math.max(1, Math.min(5, Number(rating) || 0));
  return Array.from({ length: 5 }, (_, i) => i < Math.round(value));
}

function CommunityPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [formData, setFormData] = useState({
    serviceName: '',
    rating: '5',
    title: '',
    experience: '',
    tips: '',
    postAnonymously: false,
  });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    try {
      const storedPosts = JSON.parse(localStorage.getItem(COMMUNITY_STORAGE_KEY) || '[]');
      if (Array.isArray(storedPosts)) {
        setPosts(storedPosts);
      }
    } catch {
      setPosts([]);
    }
  }, []);

  const serviceOptions = useMemo(() => {
    const userServices = JSON.parse(localStorage.getItem('user_services') || '[]');
    const allServices = [...DEMO_SERVICES, ...(Array.isArray(userServices) ? userServices : [])];
    const uniqueServiceNames = [...new Set(allServices.map((item) => item.name).filter(Boolean))];
    return uniqueServiceNames.sort((a, b) => a.localeCompare(b));
  }, []);

  const topRatedPosts = useMemo(() => {
    return [...posts]
      .sort((a, b) => Number(b.rating) - Number(a.rating) || new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);
  }, [posts]);

  const latestPosts = useMemo(() => {
    return [...posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [posts]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (error) setError('');
    if (successMessage) setSuccessMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.serviceName || !formData.title.trim() || !formData.experience.trim()) {
      setError('Service, review title, and experience are required.');
      return;
    }

    if (formData.experience.trim().length < 30) {
      setError('Please write at least 30 characters so your review is useful to other students.');
      return;
    }

    const newPost = {
      id: `community-${Date.now()}`,
      serviceName: formData.serviceName,
      rating: Number(formData.rating),
      title: formData.title.trim(),
      experience: formData.experience.trim(),
      tips: formData.tips.trim(),
      authorName: formData.postAnonymously ? 'Anonymous Student' : (user?.name || 'Student'),
      authorCollege: user?.college || 'College not specified',
      createdAt: new Date().toISOString(),
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(updatedPosts));

    setFormData({
      serviceName: '',
      rating: '5',
      title: '',
      experience: '',
      tips: '',
      postAnonymously: false,
    });
    setSuccessMessage('Your review has been shared with the community.');
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <section className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold" style={{ color: 'var(--color-text-tertiary)' }}>
            Community
          </p>
          <h1 className="text-3xl sm:text-4xl font-black mt-2" style={{ color: 'var(--color-text-primary)' }}>
            Student Service Community
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base" style={{ color: 'var(--color-text-secondary)' }}>
            Share your real experiences about PGs, cafes, laundry, medical stores, and other student services.
            Your reviews help new students make better decisions.
          </p>
        </section>

        <section className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-1">
            <div className="rounded-2xl border p-5 sm:p-6 sticky top-24" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
              <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>Share Your Experience</h2>

              {error && (
                <div className="mb-4 rounded-xl border px-3 py-2 text-sm" style={{ borderColor: 'rgba(239,68,68,0.35)', color: '#ef4444' }}>
                  {error}
                </div>
              )}

              {successMessage && (
                <div className="mb-4 rounded-xl border px-3 py-2 text-sm" style={{ borderColor: 'rgba(34,197,94,0.35)', color: '#22c55e' }}>
                  {successMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--color-text-tertiary)' }}>Service</label>
                  <select
                    name="serviceName"
                    value={formData.serviceName}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border px-3 py-2.5 text-sm"
                    style={{ backgroundColor: 'var(--form-bg)', color: 'var(--form-text)', borderColor: 'var(--form-border)' }}
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map((serviceName) => (
                      <option key={serviceName} value={serviceName}>{serviceName}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--color-text-tertiary)' }}>Rating</label>
                  <select
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border px-3 py-2.5 text-sm"
                    style={{ backgroundColor: 'var(--form-bg)', color: 'var(--form-text)', borderColor: 'var(--form-border)' }}
                  >
                    <option value="5">5 - Excellent</option>
                    <option value="4">4 - Good</option>
                    <option value="3">3 - Average</option>
                    <option value="2">2 - Poor</option>
                    <option value="1">1 - Very poor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--color-text-tertiary)' }}>Review title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Quick summary of your experience"
                    className="w-full rounded-xl border px-3 py-2.5 text-sm"
                    style={{ backgroundColor: 'var(--form-bg)', color: 'var(--form-text)', borderColor: 'var(--form-border)' }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--color-text-tertiary)' }}>Experience</label>
                  <textarea
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="What was good/bad? Value for money? Cleanliness? Service quality?"
                    className="w-full rounded-xl border px-3 py-2.5 text-sm resize-none"
                    style={{ backgroundColor: 'var(--form-bg)', color: 'var(--form-text)', borderColor: 'var(--form-border)' }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--color-text-tertiary)' }}>Tips for students (optional)</label>
                  <textarea
                    name="tips"
                    value={formData.tips}
                    onChange={handleInputChange}
                    rows={2}
                    placeholder="Best time to visit, hidden costs, negotiation tips..."
                    className="w-full rounded-xl border px-3 py-2.5 text-sm resize-none"
                    style={{ backgroundColor: 'var(--form-bg)', color: 'var(--form-text)', borderColor: 'var(--form-border)' }}
                  />
                </div>

                <label className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  <input
                    type="checkbox"
                    name="postAnonymously"
                    checked={formData.postAnonymously}
                    onChange={handleInputChange}
                    className="rounded border"
                  />
                  Post anonymously
                </label>

                <button
                  type="submit"
                  className="w-full rounded-xl py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 transition-all"
                >
                  Publish Review
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <section className="rounded-2xl border p-5 sm:p-6" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
              <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>Top Rated Shared Reviews</h2>
              {topRatedPosts.length === 0 ? (
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>No reviews yet. Be the first student to share one.</p>
              ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
                  {topRatedPosts.map((post) => (
                    <article key={`top-${post.id}`} className="rounded-xl border p-3" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg-tertiary)' }}>
                      <p className="text-sm font-semibold line-clamp-1" style={{ color: 'var(--color-text-primary)' }}>{post.serviceName}</p>
                      <p className="text-xs mt-1 line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>{post.title}</p>
                      <div className="flex items-center gap-0.5 mt-2 text-amber-400">
                        {getStars(post.rating).map((filled, idx) => (
                          <svg key={`${post.id}-star-${idx}`} className={`w-3.5 h-3.5 ${filled ? 'opacity-100' : 'opacity-25'}`} viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-2xl border p-5 sm:p-6" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Latest Student Reviews</h2>
                <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: 'var(--color-bg-tertiary)', color: 'var(--color-text-tertiary)' }}>
                  {latestPosts.length} total posts
                </span>
              </div>

              {latestPosts.length === 0 ? (
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Community reviews will appear here once students start sharing experiences.
                </p>
              ) : (
                <div className="space-y-3">
                  {latestPosts.map((post) => (
                    <article key={post.id} className="rounded-xl border p-4" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg-tertiary)' }}>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{post.title}</p>
                          <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>{post.serviceName}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-0.5 text-amber-400 justify-end">
                            {getStars(post.rating).map((filled, idx) => (
                              <svg key={`${post.id}-feed-star-${idx}`} className={`w-3.5 h-3.5 ${filled ? 'opacity-100' : 'opacity-25'}`} viewBox="0 0 20 20" fill="currentColor">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <p className="text-xs mt-1" style={{ color: 'var(--color-text-tertiary)' }}>{formatDateLabel(post.createdAt)}</p>
                        </div>
                      </div>

                      <p className="text-sm mt-3 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                        {post.experience}
                      </p>

                      {post.tips && (
                        <div className="mt-3 rounded-lg px-3 py-2 text-xs" style={{ backgroundColor: 'rgba(59,130,246,0.08)', color: 'var(--color-text-secondary)' }}>
                          <span className="font-semibold">Student tip:</span> {post.tips}
                        </div>
                      )}

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                        <span>By {post.authorName}</span>
                        <span>{post.authorCollege}</span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default CommunityPage;
