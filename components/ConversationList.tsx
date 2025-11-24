"use client";

import clsx from "clsx";
import type { Conversation } from "@/data/conversations";

export type ConversationListProps = {
  activeId: string;
  onSelect: (conversation: Conversation) => void;
  conversations: Conversation[];
};

export function ConversationList({ activeId, onSelect, conversations }: ConversationListProps) {
  return (
    <aside className="flex h-full w-full flex-col gap-4 overflow-y-auto border-r border-slate-200 bg-white p-4">
      <header>
        <h2 className="text-lg font-semibold text-slate-900">Inbox</h2>
        <p className="text-sm text-slate-500">
          {conversations.length} active conversation{conversations.length === 1 ? "" : "s"}
        </p>
      </header>
      <div className="flex-1 space-y-3">
        {conversations.map((conversation) => {
          const isActive = activeId === conversation.id;
          return (
            <button
              key={conversation.id}
              onClick={() => onSelect(conversation)}
              className={clsx(
                "w-full rounded-xl border border-transparent bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",
                isActive && "border-primary-400 shadow-lg"
              )}
            >
              <div className="flex items-start gap-3">
                <span
                  className={clsx(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white",
                    conversation.customer.avatarColor
                  )}
                  aria-hidden
                >
                  {conversation.customer.name
                    .split(" ")
                    .map((chunk) => chunk[0])
                    .join("")}
                </span>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-900">
                      {conversation.customer.name}
                    </p>
                    <span className="text-xs text-slate-400">
                      {conversation.customer.lastActive}
                    </span>
                  </div>
                  <p className="max-w-[24ch] text-sm text-slate-500">
                    {conversation.lastMessage}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{conversation.itemTitle}</span>
                    <span aria-hidden>•</span>
                    <span>${conversation.itemPrice}</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
