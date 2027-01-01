import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="shell py-32">
      <h1 className="font-serif text-display">This page does not exist.</h1>
      <p className="mt-8 text-lg">
        The address may have changed. Start again from the{' '}
        <Link href="/" className="dashed-link">
          homepage
        </Link>
        .
      </p>
    </div>
  );
}
