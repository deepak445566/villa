import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="sec dew min-h-[70svh] pt-[calc(var(--top)+96px)] max-lg:text-center">
      <h1 className="text-[clamp(40px,6vw,84px)]">This page is not on the plan.</h1>
      <p className="mt-5 mb-9 text-[19px]">The link may be old. Start again from the home page.</p>
      <Link className="button" href="/">Back to the home page</Link>
    </section>
  );
}
