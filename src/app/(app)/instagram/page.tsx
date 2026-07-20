import InstagramClient from './InstagramClient';

export default function InstagramPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-medium text-twilight">Instagram</h1>
        <p className="mt-1 text-sm text-twilight/60">
          Captions and Reel scripts, adapted from your voice profile for a shorter, more visual medium.
        </p>
      </div>
      <InstagramClient />
    </div>
  );
}
