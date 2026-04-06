import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { User, CreditCard } from 'lucide-react';
import Button from '../components/common/Button';
import api from '../services/api';

export default function Settings() {
  const { user, setUser } = useAuthStore();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await api.patch('/api/auth/me', { displayName });
      setUser(res.data.data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold font-[family-name:var(--font-display)] mb-8">Settings</h1>

        {/* Profile */}
        <div className="bg-surface border border-border rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Profile</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-text-secondary mb-1.5 block">Display Name</label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full bg-surface-lighter border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="text-sm text-text-secondary mb-1.5 block">Email</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full bg-surface-lighter border border-border rounded-lg px-4 py-2.5 text-text-muted cursor-not-allowed"
              />
            </div>

            <Button onClick={handleSave} loading={saving}>
              {saved ? 'Saved!' : 'Save Changes'}
            </Button>
          </div>
        </div>

        {/* Subscription */}
        <div className="bg-surface border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <CreditCard className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Subscription</h2>
          </div>

          <div className="flex items-center justify-between p-4 bg-surface-lighter rounded-lg">
            <div>
              <span className="font-medium capitalize">{user?.plan || 'Free'} Plan</span>
              <p className="text-sm text-text-muted mt-1">
                {user?.creditsRemaining} credits remaining
              </p>
            </div>
            <Button variant="secondary" size="sm">
              Upgrade
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
