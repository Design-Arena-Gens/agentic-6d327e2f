"use client";

import { useEffect, useMemo, useState } from "react";
import { ClipboardIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { quickReplies, type Conversation } from "@/data/conversations";
import { renderTemplate } from "@/lib/template";
import clsx from "clsx";

export type ReplyComposerProps = {
  conversation: Conversation;
};

export function ReplyComposer({ conversation }: ReplyComposerProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    () => quickReplies.find((template) => template.intents.includes(conversation.intent))?.id || quickReplies[0]?.id || ""
  );
  const [contextOverrides, setContextOverrides] = useState<Record<string, string>>({
    name: conversation.customer.name,
    pickupWindow: "tomorrow",
    pickupArea: conversation.customer.location,
    price: conversation.itemPrice.toString(),
    bundleItem: "a matching side table",
    bundlePrice: (conversation.itemPrice + 80).toString()
  });
  const [customMessage, setCustomMessage] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const activeTemplate = useMemo(() => {
    return quickReplies.find((template) => template.id === selectedTemplateId) || null;
  }, [selectedTemplateId]);

  const preview = useMemo(() => {
    if (!activeTemplate) {
      return customMessage || "";
    }
    const base = renderTemplate(activeTemplate.template, contextOverrides);
    if (customMessage.trim().length === 0) {
      return base;
    }
    return `${base}\n\n${customMessage.trim()}`;
  }, [activeTemplate, contextOverrides, customMessage]);

  const handleCopy = async () => {
    if (!preview) return;
    await navigator.clipboard.writeText(preview);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const updateContext = (key: string, value: string) => {
    setContextOverrides((previous) => ({
      ...previous,
      [key]: value
    }));
  };

  const placeholders = useMemo(() => {
    if (!activeTemplate) return [] as string[];
    const result: string[] = [];
    const regex = /\{(.*?)\}/g;
    let matched: RegExpExecArray | null;
    while ((matched = regex.exec(activeTemplate.template)) !== null) {
      result.push(matched[1].trim());
    }
    return result;
  }, [activeTemplate]);

  const filteredTemplates = useMemo(() => {
    return quickReplies.filter((template) =>
      template.intents.includes(conversation.intent)
    );
  }, [conversation.intent]);

  useEffect(() => {
    setContextOverrides((previous) => ({
      ...previous,
      name: conversation.customer.name,
      pickupArea: conversation.customer.location,
      price: conversation.itemPrice.toString(),
      bundlePrice: (conversation.itemPrice + 80).toString()
    }));
    const templateForIntent = quickReplies.find((template) => template.intents.includes(conversation.intent));
    if (templateForIntent) {
      setSelectedTemplateId(templateForIntent.id);
    }
  }, [conversation]);

  return (
    <aside className="flex w-full max-w-md flex-col gap-4">
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <header className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Smart Replies</h2>
            <p className="text-sm text-slate-500">Select a template tailored to this buyer.</p>
          </div>
        </header>
        <div className="flex flex-col gap-2">
          {filteredTemplates.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => setSelectedTemplateId(template.id)}
              className={clsx(
                "rounded-xl border border-slate-200 p-4 text-left transition hover:border-primary-400",
                template.id === selectedTemplateId && "border-primary-500 bg-primary-50"
              )}
            >
              <p className="text-sm font-semibold text-slate-900">{template.label}</p>
              <p className="mt-2 text-sm text-slate-500">{template.template}</p>
            </button>
          ))}
        </div>
      </section>

      {placeholders.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <header className="flex items-center gap-2">
            <SparklesIcon className="h-5 w-5 text-primary-500" />
            <div>
              <h3 className="font-semibold text-slate-900">Personalize</h3>
              <p className="text-sm text-slate-500">Update key details to match the offer.</p>
            </div>
          </header>
          <div className="grid grid-cols-1 gap-3">
            {placeholders.map((placeholder) => (
              <label key={placeholder} className="flex flex-col gap-1 text-sm">
                <span className="text-slate-500 uppercase tracking-wide">{placeholder}</span>
                <input
                  value={contextOverrides[placeholder] ?? ""}
                  onChange={(event) => updateContext(placeholder, event.target.value)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  placeholder={`Enter ${placeholder}`}
                />
              </label>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <header>
          <h3 className="font-semibold text-slate-900">Add Final Touches</h3>
          <p className="text-sm text-slate-500">Keep responses friendly and confident.</p>
        </header>
        <textarea
          value={customMessage}
          onChange={(event) => setCustomMessage(event.target.value)}
          rows={5}
          placeholder="Add optional personal notes or logistics..."
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
        />
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-slate-400">Preview</p>
          <div className="rounded-xl border border-dashed border-primary-200 bg-primary-50/70 p-4 text-sm text-slate-800">
            {preview || "Select a template to get started."}
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          disabled={!preview}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-600 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <ClipboardIcon className="h-5 w-5" />
          {copied ? "Copied!" : "Copy reply"}
        </button>
      </section>
    </aside>
  );
}
