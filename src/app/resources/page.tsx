'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { BookOpen, ExternalLink, Search } from 'lucide-react';
import { CURRICULUM_MODULES } from '@/data/curriculum';
import { ResourceLink } from '@/types/curriculum';

interface ModuleResourceEntry {
  resource: ResourceLink;
  topicId: string;
  topicTitle: string;
}

export default function ResourcesPage() {
  const [query, setQuery] = useState('');

  const groupedResources = useMemo(() => {
    const q = query.trim().toLowerCase();

    return CURRICULUM_MODULES.map((mod) => {
      const seenUrls = new Set<string>();
      const entries: ModuleResourceEntry[] = [];

      for (const ch of mod.chapters) {
        for (const topic of ch.topics) {
          for (const res of topic.resources) {
            if (seenUrls.has(res.url)) continue;
            const matches =
              q.length === 0 ||
              res.title.toLowerCase().includes(q) ||
              topic.title.toLowerCase().includes(q) ||
              mod.title.toLowerCase().includes(q);
            if (matches) {
              seenUrls.add(res.url);
              entries.push({
                resource: res,
                topicId: topic.id,
                topicTitle: topic.title,
              });
            }
          }
        }
      }

      return { moduleItem: mod, entries };
    }).filter((group) => group.entries.length > 0);
  }, [query]);

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Learning Resources
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Official documentation, guides, and references organized by curriculum module.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter resources by title, topic, or module..."
          aria-label="Filter resources"
          className="w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] pl-9 pr-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-orange-500"
        />
      </div>

      {/* Resources by Module */}
      {groupedResources.length === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 p-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
          No resources match your search query.
        </div>
      ) : (
        <div className="space-y-5">
          {groupedResources.map(({ moduleItem, entries }) => (
            <section
              key={moduleItem.id}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] overflow-hidden"
            >
              <div className="flex items-center justify-between gap-2 px-4 py-3 bg-zinc-50 dark:bg-[#14171c] border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2 min-w-0">
                  <BookOpen className="h-4 w-4 text-orange-500 shrink-0" />
                  <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                    Module {moduleItem.number}: {moduleItem.title}
                  </h2>
                </div>
                <Link
                  href={`/module/${moduleItem.id}`}
                  className="text-xs text-orange-600 dark:text-orange-400 hover:underline shrink-0"
                >
                  Open Module
                </Link>
              </div>

              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {entries.map(({ resource, topicId, topicTitle }) => (
                  <div
                    key={resource.url}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 shrink-0">
                        {resource.type}
                      </span>
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-orange-600 dark:hover:text-orange-400 truncate inline-flex items-center gap-1.5"
                      >
                        <span className="truncate">{resource.title}</span>
                        <ExternalLink className="h-3 w-3 shrink-0 text-zinc-400" />
                      </a>
                    </div>

                    <Link
                      href={`/topic/${topicId}`}
                      className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 shrink-0 pl-10 sm:pl-0"
                    >
                      {topicTitle}
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
