"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Copy, Check, ChevronRight } from "lucide-react";
import { getDocBySlug } from "@/lib/docs-data";
import { useState } from "react";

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

export default function InstallationPage() {
  const params = useParams();
  const slug = params.slug as string;
  const doc = getDocBySlug(slug);

  if (!doc) {
    return (
      <div className="min-h-screen bg-[#1d1d1d] flex items-center justify-center">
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

  // Build TOC sections
  const tocSections: { id: string; label: string }[] = [];
  if (doc.installation)
    tocSections.push({ id: "installation", label: "Download Script" });
  if (doc.config)
    tocSections.push({ id: "configuration", label: "Configuration" });
  if (doc.features)
    tocSections.push({ id: "features", label: "Features" });
  if (doc.commands)
    tocSections.push({ id: "commands", label: "Commands & Exports" });
  if (doc.exports) tocSections.push({ id: "exports", label: "Exports" });

  return (
    <div className="min-h-screen bg-[#1d1d1d]">
      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 min-w-0 max-w-[1536px] p-8">
          {/* Breadcrumb */}
          <nav className="mb-3">
            <ol className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#bdc1c3]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Scripts
                </Link>
              </li>
              <li>
                <ChevronRight className="h-3 w-3 text-white/30" />
              </li>
              <li>
                <Link
                  href={`/docs/${doc.slug}`}
                  className="flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span className="text-[11px]">{doc.icon}</span>
                  {doc.title}
                </Link>
              </li>
            </ol>
          </nav>

          {/* Title */}
          <h1 className="text-[36px] font-bold text-[#feffff] leading-[45px] mb-6">
            Installation
          </h1>

          {/* Description */}
          <p className="text-[16px] text-[#bdc1c3] leading-[26px] mb-8 max-w-[768px]">
            {doc.description}
            {doc.frameworks.length > 0 &&
              ` Compatible with ${doc.frameworks.join(", ")}.`}
          </p>

          {/* Installation Section */}
          {doc.installation && doc.installation.length > 0 && (
            <section id="installation" className="mb-12">
              <h2 className="text-[30px] font-semibold text-[#feffff] leading-[36px] mb-4">
                Download Script
              </h2>
              <p className="text-[16px] text-[#bdc1c3] leading-[26px] mb-5">
                To download the assets needed for this script, you must access
                the official Cfx.re portal, where all assets purchased through
                Tebex are managed.
              </p>
              <ol className="list-decimal pl-6 space-y-2.5 text-[16px] text-[#bdc1c3] leading-[26px]">
                {doc.installation.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </section>
          )}

          {/* Configuration Section */}
          {doc.config && (
            <section id="configuration" className="mb-12">
              <h2 className="text-[30px] font-semibold text-[#feffff] leading-[36px] mb-4">
                Configuration
              </h2>
              <p className="text-[16px] text-[#bdc1c3] leading-[26px] mb-5">
                Configure the script to match your server&apos;s framework and
                preferences. Below is the default configuration:
              </p>
              <div className="relative rounded-lg bg-[#0d0d0d] border border-white/[0.06] overflow-x-auto">
                <CopyButton text={doc.config} />
                <pre className="p-5 text-[13px] text-white/60 font-mono leading-[1.7]">
                  <code>{doc.config}</code>
                </pre>
              </div>
            </section>
          )}

          {/* Features Section */}
          {doc.features && doc.features.length > 0 && (
            <section id="features" className="mb-12">
              <h2 className="text-[30px] font-semibold text-[#feffff] leading-[36px] mb-4">
                Features
              </h2>
              <ul className="space-y-2 text-[16px] text-[#bdc1c3] leading-[26px]">
                {doc.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-red-400 mt-1 shrink-0">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Commands Section */}
          {doc.commands && doc.commands.length > 0 && (
            <section id="commands" className="mb-12">
              <h2 className="text-[30px] font-semibold text-[#feffff] leading-[36px] mb-4">
                Commands & Exports
              </h2>
              <div className="rounded-lg border border-white/[0.06] overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-white/[0.02]">
                      <th className="text-left px-5 py-3 text-[13px] font-semibold text-white/50 border-b border-white/[0.06]">
                        Command
                      </th>
                      <th className="text-left px-5 py-3 text-[13px] font-semibold text-white/50 border-b border-white/[0.06]">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {doc.commands.map((cmd, i) => (
                      <tr
                        key={i}
                        className="border-b border-white/[0.04] last:border-0"
                      >
                        <td className="px-5 py-3">
                          <code className="text-[13px] bg-white/[0.06] px-2 py-0.5 rounded text-red-400/80 font-mono">
                            {cmd.command}
                          </code>
                        </td>
                        <td className="px-5 py-3 text-[14px] text-white/45">
                          {cmd.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Exports Section */}
          {doc.exports && doc.exports.length > 0 && (
            <section id="exports" className="mb-12">
              <h2 className="text-[30px] font-semibold text-[#feffff] leading-[36px] mb-4">
                Exports
              </h2>
              <div className="space-y-5">
                {doc.exports.map((exp, i) => (
                  <div key={i}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <code className="text-[14px] font-mono font-semibold text-red-400">
                        {exp.name}
                      </code>
                      {exp.params && (
                        <code className="text-[12px] font-mono text-white/30">
                          ({exp.params})
                        </code>
                      )}
                    </div>
                    <p className="text-[14px] text-white/45 mb-2">
                      {exp.description}
                    </p>
                    {exp.params && (
                      <div className="relative rounded-lg bg-[#0d0d0d] border border-white/[0.06]">
                        <CopyButton
                          text={`exports['grand-${doc.slug}']:${exp.name}(${exp.params})`}
                        />
                        <pre className="p-4 text-[12px] text-white/40 font-mono">
                          <code>{`exports['grand-${doc.slug}']:${exp.name}(${exp.params})`}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Previous / Next Navigation */}
          <div className="border-t border-white/[0.06] pt-6 mt-8 flex items-center justify-between">
            <Link
              href={`/docs/${doc.slug}`}
              className="group flex flex-col items-start gap-1 text-white/40 hover:text-white/70 transition-colors"
            >
              <span className="text-[12px]">Previous</span>
              <span className="text-[14px] font-medium text-[#feffff] group-hover:text-white">
                {doc.title}
              </span>
            </Link>
            <Link
              href={`/docs/${doc.slug}/installation`}
              className="group flex flex-col items-end gap-1 text-white/40 hover:text-white/70 transition-colors"
            >
              <span className="text-[12px]">Next</span>
              <span className="text-[14px] font-medium text-[#feffff] group-hover:text-white">
                Configuration
              </span>
            </Link>
          </div>
        </main>

        {/* Right TOC Sidebar */}
        <aside className="hidden xl:block w-[220px] shrink-0 sticky top-0 h-screen pt-8 pr-6">
          <div className="space-y-1">
            {tocSections.map((section, i) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`block text-[13px] py-1 transition-colors ${
                  i === 0
                    ? "text-red-400 font-medium"
                    : "text-white/30 hover:text-white/50"
                }`}
              >
                {section.label}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
