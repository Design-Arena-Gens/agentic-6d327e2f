"use client";

import Image from "next/image";
import { type Conversation } from "@/data/conversations";
import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";

export type ConversationDetailProps = {
  conversation: Conversation;
};

export function ConversationDetail({ conversation }: ConversationDetailProps) {
  return (
    <section className="flex flex-1 flex-col gap-6 overflow-hidden">
      <header className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              {conversation.customer.name}
            </h1>
            <p className="text-sm text-slate-500">
              {conversation.customer.location} · Last active {conversation.customer.lastActive}
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
              <Image
                src={conversation.itemImage}
                alt={conversation.itemTitle}
                width={72}
                height={72}
                className="h-18 w-18 rounded-xl object-cover"
              />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {conversation.itemTitle}
                </p>
                <p className="text-sm text-slate-500">${conversation.itemPrice}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-start gap-2 text-sm text-slate-500">
          <ChatBubbleLeftRightIcon className="h-5 w-5 text-primary-500" />
          <p>{conversation.notes}</p>
        </div>
      </header>
      <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-inner">
        {conversation.timeline.map((entry) => (
          <div
            key={entry.id}
            className={
              entry.author === "customer"
                ? "ml-0 max-w-[80%] rounded-2xl rounded-bl-sm bg-slate-100 p-4"
                : "ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-primary-500 p-4 text-white"
            }
          >
            <p className="text-sm leading-relaxed">{entry.message}</p>
            <p
              className={
                entry.author === "customer"
                  ? "mt-2 text-xs text-slate-400"
                  : "mt-2 text-xs text-blue-100"
              }
            >
              {entry.timestamp}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
