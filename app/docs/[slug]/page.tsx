"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ExternalLink,
  Terminal,
  Package,
  Settings,
  Code2,
  BookOpen,
  Copy,
  Check,
  ShoppingCart,
} from "lucide-react";
import { getDocBySlug, type Framework } from "@/lib/docs-data";
import { Footer } from "@/components/Footer";
import { useState } from "react";

const frameworkBadge: Record<
  Framework,
  { bg: string; text: string; border: string }
> = {
  ESX: {
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    border: "border-blue-500/20",
  },
  QB: {
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    border: "border-purple-500/20",
  },
  QBOX: {
    bg: "bg-indigo-500/10",
    text: "text-indigo-400",
    border: "border-indigo-500/20",
  },
  STANDALONE: {
    bg: "bg-green-500/10",
    text: "text-green-400",
    border: "border-green-500/20",
  },
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 p-1.5 rounded-md bg-white/5 hover:bg-white/10 text-white/30 hover:text-white/60 transition-all"
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-green-400" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </button>
  );
}

export default function DocPage() {
  const params = useParams();
  const slug = params.slug as string;
  const doc = getDocBySlug(slug);

  if (!doc) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Not Found</h1>
          <p className="text-white/40 mb-6">
            This documentation page does not exist.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Docs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              All Resources
            </Link>
            <div className="flex items-center gap-3">
              <a
                href="https://grandstorewebsite.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 hover:bg-red-500 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
              >
                <ShoppingCart className="h-3.5 w-3.5" />
                Buy Now
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Title Section */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 text-3xl border border-white/5">
              {doc.icon}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                {doc.title}
              </h1>
              <p className="text-sm text-white/40 mt-1">{doc.category}</p>
            </div>
          </div>
          <p className="text-white/60 leading-relaxed max-w-2xl">
            {doc.description}
          </p>

          {/* Framework badges */}
          <div className="flex flex-wrap gap-2 mt-4">
            {doc.frameworks.map((fw) => (
              <span
                key={fw}
                className={`inline-flex items-center rounded-lg border px-3 py-1 text-xs font-bold ${frameworkBadge[fw].bg} ${frameworkBadge[fw].text} ${frameworkBadge[fw].border}`}
              >
                {fw}
              </span>
            ))}
          </div>
        </div>

        {/* Table of Contents */}
        <div className="mb-10 glass-card rounded-xl p-5">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-red-400" />
            Table of Contents
          </h3>
          <nav className="flex flex-wrap gap-2">
            {doc.features && (
              <a
                href="#features"
                className="text-xs text-white/40 hover:text-red-400 transition-colors bg-white/5 px-3 py-1.5 rounded-md"
              >
                Features
              </a>
            )}
            {doc.installation && (
              <a
                href="#installation"
                className="text-xs text-white/40 hover:text-red-400 transition-colors bg-white/5 px-3 py-1.5 rounded-md"
              >
                Installation
              </a>
            )}
            {doc.config && (
              <a
                href="#configuration"
                className="text-xs text-white/40 hover:text-red-400 transition-colors bg-white/5 px-3 py-1.5 rounded-md"
              >
                Configuration
              </a>
            )}
            {doc.commands && (
              <a
                href="#commands"
                className="text-xs text-white/40 hover:text-red-400 transition-colors bg-white/5 px-3 py-1.5 rounded-md"
              >
                Commands
              </a>
            )}
            {doc.exports && (
              <a
                href="#exports"
                className="text-xs text-white/40 hover:text-red-400 transition-colors bg-white/5 px-3 py-1.5 rounded-md"
              >
                Exports & API
              </a>
            )}
          </nav>
        </div>

        {/* Features */}
        {doc.features && doc.features.length > 0 && (
          <section id="features" className="mb-12">
            <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2 pb-3 border-b border-white/5">
              <Package className="h-5 w-5 text-red-400" />
              Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {doc.features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-lg bg-white/[0.02] border border-white/5 p-3.5"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400 text-[10px] font-bold">
                    ✓
                  </span>
                  <span className="text-sm text-white/60">{feature}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Installation */}
        {doc.installation && doc.installation.length > 0 && (
          <section id="installation" className="mb-12">
            <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2 pb-3 border-b border-white/5">
              <Terminal className="h-5 w-5 text-red-400" />
              Installation Guide
            </h2>
            <div className="space-y-3">
              {doc.installation.map((step, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 rounded-lg bg-white/[0.02] border border-white/5 p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-400 text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="text-sm text-white/60 pt-1">{step}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Configuration */}
        {doc.config && (
          <section id="configuration" className="mb-12">
            <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2 pb-3 border-b border-white/5">
              <Settings className="h-5 w-5 text-red-400" />
              Configuration
            </h2>
            <div className="relative rounded-xl bg-[#111] border border-white/5 p-5 overflow-x-auto">
              <CopyButton text={doc.config} />
              <pre className="text-sm text-white/60 font-mono leading-relaxed">
                <code>{doc.config}</code>
              </pre>
            </div>
          </section>
        )}

        {/* Commands */}
        {doc.commands && doc.commands.length > 0 && (
          <section id="commands" className="mb-12">
            <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2 pb-3 border-b border-white/5">
              <Terminal className="h-5 w-5 text-red-400" />
              Commands
            </h2>
            <div className="rounded-xl border border-white/5 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-white/[0.02]">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-white/60 border-b border-white/5">
                      Command
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-white/60 border-b border-white/5">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {doc.commands.map((cmd, i) => (
                    <tr
                      key={i}
                      className="border-b border-white/5 last:border-0"
                    >
                      <td className="px-4 py-3">
                        <code className="text-xs bg-white/5 px-2 py-1 rounded text-red-400 font-mono">
                          {cmd.command}
                        </code>
                      </td>
                      <td className="px-4 py-3 text-sm text-white/50">
                        {cmd.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Exports & API */}
        {doc.exports && doc.exports.length > 0 && (
          <section id="exports" className="mb-12">
            <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2 pb-3 border-b border-white/5">
              <Code2 className="h-5 w-5 text-red-400" />
              Exports & API
            </h2>
            <div className="space-y-4">
              {doc.exports.map((exp, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white/[0.02] border border-white/5 p-5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <code className="text-sm font-mono font-bold text-red-400">
                      {exp.name}
                    </code>
                    {exp.params && (
                      <code className="text-xs font-mono text-white/30">
                        ({exp.params})
                      </code>
                    )}
                  </div>
                  <p className="text-sm text-white/50">{exp.description}</p>
                  {exp.params && (
                    <div className="mt-3 relative">
                      <pre className="text-xs text-white/40 font-mono bg-[#111] rounded-lg p-3 border border-white/5">
                        <code>{`exports['grand-${doc.slug}']:${exp.name}(${exp.params})`}</code>
                      </pre>
                      <CopyButton
                        text={`exports['grand-${doc.slug}']:${exp.name}(${exp.params})`}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <div className="glass-card rounded-xl p-8 text-center">
          <h3 className="text-lg font-bold text-white mb-2">
            Ready to get started?
          </h3>
          <p className="text-sm text-white/40 mb-6">
            Purchase {doc.title} and start building your server today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://grandstorewebsite.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <ShoppingCart className="h-4 w-4" />
              Buy on Grand Store
            </a>
            <a
              href="https://discord.gg/P5jT2tk3TC"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Need Help? Join Discord
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
