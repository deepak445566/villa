import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="band first lost">
      <div className="wrap">
        <h1>This page is not on the plan.</h1>
        <p>The link may be old. Start again from the home page.</p>
        <Link className="btn" href="/">Back to the home page</Link>
      </div>
    </section>
  );
}
