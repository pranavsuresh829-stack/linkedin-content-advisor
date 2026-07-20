import VoiceClient from './VoiceClient';
import DataBackup from '@/components/DataBackup';

export default function VoicePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-medium text-twilight">Voice Profile</h1>
        <p className="mt-1 text-sm text-twilight/60">
          This is what gets fed into every writing call. Paste 15-20 of your best/most-you posts, and add
          style rules — the more specific, the better the drafts.
        </p>
      </div>
      <VoiceClient />
      <DataBackup />
    </div>
  );
}
