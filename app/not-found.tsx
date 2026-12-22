import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="sec pt-40">
      <h1>This page is not on the plan.</h1>
      <p className="mt-4 mb-8 text-[19px]">The link may be old. Start again from the home page.</p>
      <Link className="button" href="/">Back to Neem Court</Link>
    </section>
  );
}
