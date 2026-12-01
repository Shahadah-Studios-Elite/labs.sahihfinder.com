import React, { useState } from 'react';
import {
  FlaskConical,
  Sparkles,
  Trophy,
  ArrowUpRight,
  Terminal,
  Bell,
  CheckCircle2,
  Loader2
} from 'lucide-react';

interface Experiment {
  id: number;
  title: string;
  category: string;
  status: string;
  description: string;
  tags: string[];
  link: string;
}

interface Hackathon {
  id: string;
  title: string;
  timeline: string;
  prizePool: string;
  focus: string;
}

const EXPERIMENTS: Experiment[] = [
  {
    id: 1,
    title: 'Sahih Atlas — Interactive Hadith Map',
    category: 'Data Viz',
    status: 'Live Beta',
    description:
      'Interactive geography and timeline mapping authenticated Hadith narrations across historical epochs and scholarly centers.',
    tags: ['Leaflet', 'React', 'Geography'],
    link: './sahih-atlas/'
  },
  {
    id: 2,
    title: 'Semantic Hadith Search Engine',
    category: 'AI & NLP',
    status: 'In Testing',
    description:
      'Vector-based search engine allowing natural language queries across authenticated narrations with contextual cross-referencing.',
    tags: ['Embeddings', 'React', 'Vector DB'],
    link: '#'
  },
  {
    id: 3,
    title: 'Classical Arabic Root Analyzer',
    category: 'Linguistics',
    status: 'Prototype',
    description:
      'Morphological breakdown tool extracting triliteral roots and classical dictionary definitions on hover.',
    tags: ['NLP', 'Morphology', 'WebAssembly'],
    link: '#'
  },
  {
    id: 4,
    title: 'SahihFinder Public GraphQL API',
    category: 'Developer Tools',
    status: 'Alpha',
    description:
      'High-speed, rate-limit-friendly API endpoint for developers building educational and research applications.',
    tags: ['GraphQL', 'Edge Cache', 'Open Source'],
    link: '#'
  }
];

const UPCOMING_HACKATHONS: Hackathon[] = [
  {
    id: 'hack-1',
    title: 'SahihFinder Global Builders Sprint 01',
    timeline: 'Q1 2027 • Virtual',
    prizePool: '$5,000 in Grants & Credits',
    focus:
      'Open-source tools for Islamic scholarship, verification workflows, and accessible learning interfaces.'
  },
 
];
export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [email, setEmail] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [subscribed, setSubscribed] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const categories = ['All', 'Data Viz', 'AI & NLP', 'Linguistics', 'Developer Tools'];

  const filteredExperiments =
    selectedCategory === 'All'
      ? EXPERIMENTS
      : EXPERIMENTS.filter((exp) => exp.category === selectedCategory);

  const handleNotify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setErrorMsg('');

    try {
      const formData = new FormData();
      formData.append('access_key', '0f669422-bfd6-40e3-9f10-67d6bbb42c9e');
      formData.append('subject', 'New SahihFinder Labs Hackathon Waitlist Signup');
      formData.append('from_name', 'SahihFinder Labs');
      formData.append('email', email.trim());

      const response = await fetch('https://web3forms.com', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        setSubscribed(true);
        setEmail('');
      } else {
        setErrorMsg(result.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      console.error('Web3Forms error:', err);
      setErrorMsg('Blocked by browser extension or network firewall. Try disabling ad-blockers.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Navigation */}
      <nav className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <FlaskConical className="w-4 h-4" />
            </div>
            <span className="font-bold tracking-tight text-lg">
              labs.<span className="text-emerald-400">sahihfinder</span>.com
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <a href="#experiments" className="hover:text-white transition-colors">
              Experiments
            </a>
            <a href="./sahih-atlas/" className="hover:text-emerald-400 transition-colors">
              Sahih Atlas
            </a>
            <a href="#hackathons" className="hover:text-white transition-colors">
              Hackathons
            </a>
            <a
              href="https://sahihfinder.com"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium"
            >
              Main Site <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-6xl mx-auto px-6 pt-20 pb-16 border-b border-slate-800/60">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-6">
          <Terminal className="w-3.5 h-3.5" />
          <span>R&D Sandbox & Open Innovation</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
          Building the next generation of{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
            knowledge tools.
          </span>
        </h1>
        <p className="mt-6 text-lg text-slate-400 max-w-2xl leading-relaxed">
          Welcome to SahihFinder Labs. Here we prototype experimental search interfaces, interactive
          historical atlases, and developer APIs before they graduate to production.
        </p>
      </header>
      {/* Experiments Section */}
      <section id="experiments" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              Active Experiments
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Early-stage prototypes open for community testing and feedback.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Experiments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredExperiments.map((exp) => (
            <div
              key={exp.id}
              className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">
                    {exp.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400 border border-slate-700 px-2 py-0.5 rounded">
                    {exp.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {exp.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{exp.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="text-xs text-slate-500 font-mono">
                      #{tag}
                    </span>
                  ))}
                </div>
                <a
                  href={exp.link}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-emerald-400 transition-colors"
                >
                  Launch Demo <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* Hackathons Coming Soon Section */}
      <section id="hackathons" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-800/60">
        <div className="rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-8 md:p-12 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row gap-12 justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-4">
                <Trophy className="w-3.5 h-3.5" />
                <span>COMING SOON</span>
              </div>
              <h2 className="text-3xl font-bold text-white">SahihFinder Labs Hackathons</h2>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                Collaborate with engineers, designers, and researchers worldwide to build open-source
                tools powered by SahihFinder APIs.
              </p>

              {/* Notification Form */}
              <div className="mt-8">
                {subscribed ? (
                  <div className="inline-flex items-center gap-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-xl text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>You're on the list! We'll notify you when registration opens.</span>
                  </div>
                ) : (
                  <form onSubmit={handleNotify} className="flex flex-col sm:flex-row gap-3 max-w-md">
                    <input
                      type="email"
                      required
                      disabled={loading}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="developer@domain.com"
                      className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Bell className="w-4 h-4" />
                          Notify Me
                        </>
                      )}
                    </button>
                  </form>
                )}

                {errorMsg && <p className="mt-2.5 text-xs text-rose-400">{errorMsg}</p>}
              </div>
            </div>

            {/* Upcoming Tracks */}
            <div className="flex-1 space-y-4">
              {UPCOMING_HACKATHONS.map((hack) => (
                <div
                  key={hack.id}
                  className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800/90"
                >
                  <div className="flex items-center justify-between text-xs text-amber-400 font-mono mb-1.5">
                    <span>{hack.timeline}</span>
                    <span>{hack.prizePool}</span>
                  </div>
                  <h3 className="font-bold text-white text-base">{hack.title}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{hack.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/60 py-10 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} SahihFinder Labs. Built for experimentation & open research.</p>
      </footer>
    </div>
  );
}
