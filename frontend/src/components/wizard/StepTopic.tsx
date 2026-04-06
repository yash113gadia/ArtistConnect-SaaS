import { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import Button from '../common/Button';
import type { Platform } from '../../types';

interface StepTopicProps {
  onNext: (data: { title: string; topic: string; platform: Platform }) => void;
  loading?: boolean;
}

const topicSuggestions = [
  '5 morning habits of billionaires',
  'How AI is changing healthcare',
  'Top 3 hidden iPhone features',
  'The science of procrastination',
  'Why introverts make great leaders',
  'Street food around the world',
];

export default function StepTopic({ onNext, loading }: StepTopicProps) {
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState<Platform>('reels');

  const handleSubmit = () => {
    if (!topic.trim()) return;
    onNext({
      title: topic.trim().slice(0, 60),
      topic: topic.trim(),
      platform,
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">What's your video about?</h2>
        <p className="text-text-muted mt-2">Enter a topic, idea, or paste a script outline</p>
      </div>

      <div>
        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., 5 morning habits that changed my life..."
          className="w-full h-32 bg-surface-lighter border border-border rounded-xl p-4 text-white placeholder-text-muted resize-none focus:outline-none focus:border-primary transition-colors"
          autoFocus
        />
        <div className="flex flex-wrap gap-2 mt-3">
          {topicSuggestions.map((s) => (
            <button
              key={s}
              onClick={() => setTopic(s)}
              className="px-3 py-1.5 text-xs bg-surface-lighter border border-border rounded-full text-text-secondary hover:border-primary/50 hover:text-primary transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm text-text-secondary mb-3 block">Platform</label>
        <div className="flex gap-3">
          <button
            onClick={() => setPlatform('reels')}
            className={`flex items-center gap-3 px-5 py-3 rounded-xl border transition-all ${
              platform === 'reels' ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface-lighter text-text-secondary hover:border-border-light'
            }`}
          >
            <Smartphone className="w-5 h-5" />
            <div className="text-left">
              <div className="font-medium">Instagram Reels</div>
              <div className="text-xs opacity-70">9:16, up to 90s</div>
            </div>
          </button>
          <button
            onClick={() => setPlatform('shorts')}
            className={`flex items-center gap-3 px-5 py-3 rounded-xl border transition-all ${
              platform === 'shorts' ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface-lighter text-text-secondary hover:border-border-light'
            }`}
          >
            <Monitor className="w-5 h-5" />
            <div className="text-left">
              <div className="font-medium">YouTube Shorts</div>
              <div className="text-xs opacity-70">9:16, up to 60s</div>
            </div>
          </button>
        </div>
      </div>

      <Button
        size="lg"
        onClick={handleSubmit}
        loading={loading}
        disabled={!topic.trim()}
        className="w-full"
      >
        Continue
      </Button>
    </div>
  );
}
