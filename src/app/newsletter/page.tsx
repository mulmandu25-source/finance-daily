export const metadata = {
  title: 'Newsletter'
};

export default function NewsletterPage() {
  const actionUrl = process.env.NEXT_PUBLIC_BUTTONDOWN_ACTION_URL || '';

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-semibold mb-2">Newsletter</h1>
      <p className="text-gray-600 mb-6">Get daily finance news summaries in your inbox.</p>

      <form action={actionUrl} method="post" target="_blank" className="flex gap-2">
        <input
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          className="flex-1 rounded-md border px-3 py-2"
        />
        <button type="submit" className="rounded-md border px-4 py-2 hover:bg-gray-50">Subscribe</button>
      </form>

      {!actionUrl && (
        <p className="text-xs text-amber-600 mt-3">
          Set NEXT_PUBLIC_BUTTONDOWN_ACTION_URL to your Buttondown form action for production.
        </p>
      )}
    </div>
  );
}

