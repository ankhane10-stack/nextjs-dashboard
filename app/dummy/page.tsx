"use client";

import React, { useMemo, useState } from "react";

type Status = "active" | "pending" | "archived";

interface DummyItem {
  id: string;
  name: string;
  category: string;
  status: Status;
  updatedAt: string;
}

const INITIAL_ITEMS: DummyItem[] = [
  {
    id: "DMY-001",
    name: "Sample Analytics Pipeline",
    category: "Data",
    status: "active",
    updatedAt: "2026-11-28",
  },
  {
    id: "DMY-002",
    name: "Q4 Billing Webhook",
    category: "Integrations",
    status: "pending",
    updatedAt: "2026-11-29",
  },
  {
    id: "DMY-003",
    name: "Legacy Auth Adapter",
    category: "Security",
    status: "archived",
    updatedAt: "2026-10-15",
  },
  {
    id: "DMY-004",
    name: "Notification Dispatcher",
    category: "Messaging",
    status: "active",
    updatedAt: "2026-11-30",
  },
];

const STATUS_STYLES: Record<Status, string> = {
  active: "bg-emerald-100 text-emerald-800",
  pending: "bg-amber-100 text-amber-800",
  archived: "bg-slate-200 text-slate-700",
};

export default function DummyPage() {
  const [items] = useState<DummyItem[]>(INITIAL_ITEMS);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | Status>("all");
  const [selectedId, setSelectedId] = useState<string | null>(
    INITIAL_ITEMS[0]?.id ?? null
  );

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [items, query, statusFilter]);

  const selectedItem =
    items.find((item) => item.id === selectedId) ?? filteredItems[0] ?? null;

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 text-slate-900">
      <header className="mb-8 flex flex-col gap-2 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-indigo-600 uppercase">
            app/dummy/page.tsx
          </p>
          <h1 className="text-2xl font-bold tracking-tight">
            Dummy Sandbox Route
          </h1>
          <p className="text-sm text-slate-600">
            Placeholder Next.js App Router page with sample state and filtering.
          </p>
        </div>
        <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {filteredItems.length} of {items.length} items shown
        </span>
      </header>

      <section className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by ID, name, or category..."
          aria-label="Search dummy items"
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm shadow-xs focus:border-indigo-500 focus:outline-none sm:max-w-xs"
        />

        <div className="flex flex-wrap gap-2">
          {(["all", "active", "pending", "archived"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition ${
                statusFilter === status
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <ul className="space-y-2 md:col-span-2">
          {filteredItems.length === 0 ? (
            <li className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              No matching dummy items found.
            </li>
          ) : (
            filteredItems.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-50/40"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-slate-500">
                          {item.id}
                        </span>
                        <span className="font-semibold text-slate-900">
                          {item.name}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.category} · Updated {item.updatedAt}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        STATUS_STYLES[item.status]
                      }`}
                    >
                      {item.status}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <aside className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="mb-3 text-sm font-semibold text-slate-800">
            Selected Item Inspector
          </h2>
          {selectedItem ? (
            <dl className="space-y-2.5 text-sm">
              <div>
                <dt className="text-xs text-slate-500">ID</dt>
                <dd className="font-mono font-medium">{selectedItem.id}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Name</dt>
                <dd className="font-medium">{selectedItem.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Category</dt>
                <dd>{selectedItem.category}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Status</dt>
                <dd className="capitalize">{selectedItem.status}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Last Updated</dt>
                <dd>{selectedItem.updatedAt}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-xs text-slate-500">Select an item to inspect.</p>
          )}
        </aside>
      </div>
    </main>
  );
}