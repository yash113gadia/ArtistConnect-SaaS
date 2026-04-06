import { Link } from 'react-router-dom';
import { Sparkles, Zap, Film, Type, Download, ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Sparkles,
    title: 'AI Script Generation',
    description: 'Enter a topic and get a viral-ready script with scenes, narration, and image prompts in seconds.',
  },
  {
    icon: Film,
    title: 'Auto Video Clips',
    description: 'AI generates stunning video clips from your scenes using state-of-the-art image-to-video models.',
  },
  {
    icon: Type,
    title: 'CapCut-like Editor',
    description: 'Arrange clips, add captions, adjust timing with an intuitive drag-and-drop timeline editor.',
  },
  {
    icon: Download,
    title: 'One-Click Export',
    description: 'Export your finished video in 1080x1920 format, ready for Instagram Reels or YouTube Shorts.',
  },
];

const steps = [
  { number: '01', title: 'Enter Your Topic', description: 'Tell us what your video is about' },
  { number: '02', title: 'AI Creates Content', description: 'Script, images, video clips, voiceover - all auto-generated' },
  { number: '03', title: 'Edit & Customize', description: 'Fine-tune in the browser-based editor' },
  { number: '04', title: 'Export & Post', description: 'Download and share on Instagram or YouTube' },
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary mb-8">
              <Zap className="w-4 h-4" />
              AI-Powered Video Creation
            </div>

            <h1 className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-display)] leading-tight">
              Create Viral
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"> Short-Form </span>
              Videos with AI
            </h1>

            <p className="text-xl text-text-secondary mt-6 max-w-2xl mx-auto">
              From topic to finished video in minutes. AI generates scripts, images, video clips, voiceover, and music.
              Edit in a CapCut-like editor. Export for Reels & Shorts.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-semibold text-lg transition-all hover:shadow-lg hover:shadow-primary/25"
              >
                Start Creating Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="inline-flex items-center gap-2 px-8 py-4 bg-surface-lighter border border-border text-white rounded-xl font-semibold text-lg hover:border-primary/50 transition-all">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </div>
          </motion.div>

          {/* Mock preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 mx-auto max-w-4xl"
          >
            <div className="bg-surface border border-border rounded-2xl p-2 shadow-2xl shadow-primary/5">
              <div className="bg-surface-lighter rounded-xl aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="w-16 h-28 bg-primary/20 rounded-lg animate-pulse-slow" />
                    <div className="w-16 h-28 bg-accent/20 rounded-lg animate-pulse-slow" style={{ animationDelay: '0.5s' }} />
                    <div className="w-16 h-28 bg-primary/20 rounded-lg animate-pulse-slow" style={{ animationDelay: '1s' }} />
                    <div className="w-16 h-28 bg-accent/20 rounded-lg animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
                    <div className="w-16 h-28 bg-primary/20 rounded-lg animate-pulse-slow" style={{ animationDelay: '2s' }} />
                  </div>
                  <p className="text-text-muted text-sm">Your video creation workspace</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-display)] text-center mb-16">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-primary/30 font-[family-name:var(--font-display)]">{step.number}</div>
                <h3 className="text-lg font-semibold mt-2">{step.title}</h3>
                <p className="text-sm text-text-muted mt-2">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-display)] text-center mb-16">
            Everything You Need
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-secondary border border-border rounded-2xl p-8 hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-text-muted mt-2">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-display)]">
            Ready to Create?
          </h2>
          <p className="text-text-secondary mt-4 text-lg">
            Start creating viral short-form videos with AI. No video editing experience required.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-semibold text-lg transition-all hover:shadow-lg hover:shadow-primary/25 mt-8"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-sm text-text-muted mt-4">3 free videos. No credit card required.</p>
        </div>
      </section>
    </div>
  );
}
