"use client";

import { useEffect, useMemo, useState } from "react";
import { ConversationDetail } from "@/components/ConversationDetail";
import { ConversationList } from "@/components/ConversationList";
import { ReplyComposer } from "@/components/ReplyComposer";
import { conversations, type Conversation } from "@/data/conversations";
import { FunnelIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

const filters: Array<{
  id: Conversation["intent"] | "all";
  label: string;
}> = [
  { id: "all", label: "All" },
  { id: "info", label: "Info" },
  { id: "offer", label: "Offers" },
  { id: "pickup", label: "Pickup" },
  { id: "negotiation", label: "Negotiation" }
];

export default function Page() {
  const [selectedFilter, setSelectedFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [activeConversation, setActiveConversation] = useState<Conversation>(conversations[0]);

  const filteredConversations = useMemo(() => {
    if (selectedFilter === "all") return conversations;
    return conversations.filter((conversation) => conversation.intent === selectedFilter);
  }, [selectedFilter]);

  const hasConversations = filteredConversations.length > 0;

  useEffect(() => {
    if (!hasConversations) return;
    const stillVisible = filteredConversations.some((conversation) => conversation.id === activeConversation.id);
    if (!stillVisible) {
      setActiveConversation(filteredConversations[0]);
    }
  }, [hasConversations, filteredConversations, activeConversation.id]);

  const handleSelect = (conversation: Conversation) => {
    setActiveConversation(conversation);
  };

  const activeId = activeConversation?.id ?? "";

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-6 py-10">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Marketplace reply desk</h1>
            <p className="text-sm text-slate-500">
              Draft confident, customer-ready responses in a single click.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
            <FunnelIcon className="h-4 w-4" />
            <span>Filter conversation type</span>
          </div>
        </div>
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setSelectedFilter(filter.id)}
              className={clsx(
                "rounded-full px-4 py-2 text-sm font-medium",
                selectedFilter === filter.id
                  ? "bg-primary-500 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-primary-400"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </header>

      <section className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-[320px,1fr,360px]">
        <ConversationList
          activeId={activeId}
          conversations={filteredConversations}
          onSelect={handleSelect}
        />
        {hasConversations ? (
          <>
            <ConversationDetail conversation={activeConversation} />
            <ReplyComposer conversation={activeConversation} />
          </>
        ) : (
          <div className="col-span-2 flex items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Select a different filter to keep the responses flowing.
          </div>
        )}
      </section>

      {!hasConversations && (
        <p className="rounded-xl border border-dashed border-primary-200 bg-primary-50/60 p-6 text-center text-sm text-slate-600">
          No conversations match this filter yet.
        </p>
      )}
    </main>
  );
}
