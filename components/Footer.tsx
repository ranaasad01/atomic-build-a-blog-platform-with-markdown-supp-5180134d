import Link from "next/link";
import { Code2 as Github, MessageCircle as Twitter, Mail, Sparkles } from 'lucide-react';
import { siteAuthor, siteConfig } from "@/lib/author";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-ink-300 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="w-8 h-8 bg-accent-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">Inkwell</span>
            </Link>
            <p className="text-sm leading-relaxed text-ink-400 max-w-xs">
              {siteConfig.tagline}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteAuthor.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-ink-400 hover:text-white hover:bg-ink-800 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={siteAuthor.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-ink-400 hover:text-white hover:bg-ink-800 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="mailto:hello@inkwell.dev"
                className="p-2 rounded-lg text-ink-400 hover:text-white hover:bg-ink-800 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-ink-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-sm text-ink-400 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/search" className="text-sm text-ink-400 hover:text-white transition-colors">Search</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Topics
            </h3>
            <ul className="space-y-2">
              <li><Link href="/tags/next.js" className="text-sm text-ink-400 hover:text-white transition-colors">Next.js</Link></li>
              <li><Link href="/tags/typescript" className="text-sm text-ink-400 hover:text-white transition-colors">TypeScript</Link></li>
              <li><Link href="/tags/react" className="text-sm text-ink-400 hover:text-white transition-colors">React</Link></li>
              <li><Link href="/tags/css" className="text-sm text-ink-400 hover:text-white transition-colors">CSS</Link></li>
              <li><Link href="/tags/performance" className="text-sm text-ink-400 hover:text-white transition-colors">Performance</Link></li>
              <li><Link href="/tags/markdown" className="text-sm text-ink-400 hover:text-white transition-colors">Markdown</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-ink-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-500">
            &copy; {currentYear} {siteConfig.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
          <p className="text-xs text-ink-500">
            Written by{" "}
            <a
              href={siteAuthor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-400 hover:text-white transition-colors"
            >
              {siteAuthor.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
