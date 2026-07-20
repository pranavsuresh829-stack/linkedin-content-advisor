import WriteClient from './WriteClient';

export default function WritePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-medium text-twilight">LinkedIn</h1>
        <p className="mt-1 text-sm text-twilight/60">Voice-matched drafting, powered by your voice profile and post history.</p>
      </div>
      <WriteClient />
    </div>
  );
}
