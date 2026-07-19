import AnalyticsClient from './AnalyticsClient';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-medium text-twilight">Analytics</h1>
        <p className="mt-1 text-sm text-twilight/60">
          No live LinkedIn API pull — LinkedIn doesn't offer easy personal API access. Refresh by re-uploading a
          fresh export from your LinkedIn analytics periodically.
        </p>
      </div>
      <AnalyticsClient />
    </div>
  );
}
