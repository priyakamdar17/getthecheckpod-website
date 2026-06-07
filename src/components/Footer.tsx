export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <p className="font-heading text-lg font-bold uppercase tracking-wider">
          Get the Check
        </p>
        <a
          href="mailto:getthecheckpod@gmail.com"
          className="mt-3 inline-block text-white/70 hover:text-brand-red transition-colors text-sm"
        >
          getthecheckpod@gmail.com
        </a>
        <p className="mt-4 text-white/40 text-xs">
          &copy; {new Date().getFullYear()} Get the Check LLC. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
