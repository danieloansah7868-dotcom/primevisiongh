import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Bot, Loader2, Send, Sparkles, X, RotateCcw, Paperclip, FileText, ImageIcon, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { SITE } from "@/lib/site";
import { LANGUAGES, type LangCode } from "@/lib/i18n";

const STORAGE_KEY = "primevision.assistant.v1";

function loadInitial(): UIMessage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as UIMessage[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function useSuggestions() {
  const { t } = useTranslation();
  return [t("ai.s1"), t("ai.s2"), t("ai.s3"), t("ai.s4")];
}

const BCP47: Record<LangCode, string> = { en: "en-GH", fr: "fr-FR", tw: "ak-GH" };

function renderText(m: UIMessage) {
  return m.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join("")
    .trim();
}

function renderFiles(m: UIMessage) {
  return m.parts.filter((p: any) => p.type === "file") as any[];
}

async function fileToPart(file: File) {
  const buf = await file.arrayBuffer();
  let binary = "";
  const bytes = new Uint8Array(buf);
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, Array.from(bytes.subarray(i, i + chunk)) as any);
  }
  const base64 = typeof window !== "undefined" ? window.btoa(binary) : "";
  return {
    type: "file" as const,
    mediaType: file.type || "application/octet-stream",
    filename: file.name,
    url: `data:${file.type || "application/octet-stream"};base64,${base64}`,
  };
}

export function AiAssistant() {
  const { t, i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage as LangCode) || "en";
  const SUGGESTIONS = useSuggestions();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState<File[]>([]);
  const [listening, setListening] = useState(false);
  const [ttsOn, setTtsOn] = useState(false);
  const recognitionRef = useRef<any>(null);
  const [initial] = useState<UIMessage[]>(() => loadInitial());
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat", body: () => ({ language: lang }) }),
    [lang],
  );
  const { messages, sendMessage, status, error, setMessages } = useChat({
    id: "primevision-assistant",
    messages: initial,
    transport,
    onError: (e) => console.error("chat error", e),
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {}
  }, [messages]);

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  // Speak the latest assistant message when TTS is on.
  useEffect(() => {
    if (!ttsOn || status !== "ready" || typeof window === "undefined") return;
    const last = messages[messages.length - 1];
    if (!last || last.role !== "assistant") return;
    const text = renderText(last);
    if (!text) return;
    try {
      window.speechSynthesis?.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = BCP47[lang];
      window.speechSynthesis?.speak(u);
    } catch {}
  }, [messages, status, ttsOn, lang]);

  const startListening = () => {
    if (typeof window === "undefined") return;
    const Recog: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!Recog) return;
    const rec = new Recog();
    rec.lang = BCP47[lang];
    rec.interimResults = false;
    rec.onresult = (e: any) => {
      const transcript = Array.from(e.results).map((r: any) => r[0].transcript).join(" ");
      setInput((prev) => (prev ? prev + " " : "") + transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };
  const stopListening = () => {
    try { recognitionRef.current?.stop(); } catch {}
    setListening(false);
  };
  const speakLast = () => {
    if (typeof window === "undefined") return;
    const last = [...messages].reverse().find((m) => m.role === "assistant");
    if (!last) return;
    const text = renderText(last);
    if (!text) return;
    window.speechSynthesis?.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = BCP47[lang];
    window.speechSynthesis?.speak(u);
  };

  const hasVoice = typeof window !== "undefined" && (((window as any).SpeechRecognition) || ((window as any).webkitSpeechRecognition));

  const busy = status === "submitted" || status === "streaming";

  const submit = async (text: string) => {
    const value = text.trim();
    if ((!value && pending.length === 0) || busy) return;
    setInput("");
    const files = pending;
    setPending([]);
    try {
      if (files.length > 0) {
        const fileParts = await Promise.all(files.map(fileToPart));
        const parts: any[] = [...fileParts];
        if (value) parts.push({ type: "text", text: value });
        await sendMessage({ role: "user", parts } as any);
      } else {
        await sendMessage({ text: value });
      }
    } catch (err) {
      console.error(err);
    }
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const onPickFiles = (files: FileList | null) => {
    if (!files) return;
    const arr = Array.from(files).filter((f) => f.size <= 15 * 1024 * 1024).slice(0, 5);
    setPending((prev) => [...prev, ...arr].slice(0, 5));
  };

  const reset = () => {
    setMessages([]);
    if (typeof window !== "undefined") window.localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t("ai.open")}
          className="fixed bottom-24 right-5 z-40 flex items-center gap-2 rounded-full bg-navy pl-3 pr-4 py-3 text-white shadow-2xl hover:scale-105 transition-transform border border-gold/40"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gold text-navy">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold hidden sm:inline">{t("ai.open")}</span>
          <span className="text-sm font-semibold sm:hidden">{t("ai.short")}</span>
        </button>
      )}

      {open && (
        <div className="fixed inset-x-0 bottom-0 z-50 sm:inset-auto sm:bottom-24 sm:right-5 sm:w-[380px] sm:max-w-[calc(100vw-2.5rem)]">
          <div className="flex h-[85vh] sm:h-[600px] flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl border border-border bg-card shadow-2xl">
            <header className="flex items-center gap-3 bg-navy px-4 py-3 text-white">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-navy">
                <Bot className="h-4 w-4" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-display text-sm font-semibold leading-tight">{t("ai.title")}</div>
                <div className="text-[11px] text-white/70">{t("ai.subtitle")}</div>
              </div>
              <select
                value={lang}
                onChange={(e) => void i18n.changeLanguage(e.target.value)}
                aria-label="Language"
                className="bg-white/10 text-white text-[11px] rounded px-1.5 py-1 border border-white/20"
              >
                {LANGUAGES.map((l) => <option key={l.code} value={l.code} className="text-navy">{l.native}</option>)}
              </select>
              <button
                onClick={() => { setTtsOn((v) => !v); if (ttsOn) window.speechSynthesis?.cancel(); }}
                aria-label={ttsOn ? t("ai.muted") : t("ai.unmuted")}
                title={ttsOn ? t("ai.muted") : t("ai.unmuted")}
                className="p-1.5 rounded hover:bg-white/10"
              >
                {ttsOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
              <button
                onClick={reset}
                aria-label={t("ai.newChat")}
                className="p-1.5 rounded hover:bg-white/10"
                title={t("ai.newChat")}
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                aria-label={t("ai.close")}
                className="p-1.5 rounded hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-secondary/30">
              {messages.length === 0 && (
                <div className="space-y-4">
                  <div className="rounded-lg bg-card border border-border p-4">
                    <div className="font-semibold text-navy text-sm">{t("ai.greetingTitle")}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{t("ai.greetingBody", { name: SITE.short })}</p>
                  </div>
                  <div className="grid gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => submit(s)}
                        className="text-left text-xs rounded-md border border-border bg-card px-3 py-2 hover:border-gold hover:text-navy transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => {
                const text = renderText(m);
                const files = renderFiles(m);
                const isUser = m.role === "user";
                return (
                  <div key={m.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-wrap leading-relaxed ${
                        isUser
                          ? "bg-navy text-white rounded-br-sm"
                          : "bg-card border border-border text-foreground rounded-bl-sm"
                      }`}
                    >
                      {files.length > 0 && (
                        <div className="mb-1.5 flex flex-wrap gap-1.5">
                          {files.map((f, i) => {
                            const isImg = String(f.mediaType || "").startsWith("image/");
                            return isImg && f.url ? (
                              <img key={i} src={f.url} alt={f.filename || "upload"} className="max-h-40 rounded-md" />
                            ) : (
                              <span key={i} className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] ${isUser ? "bg-white/15" : "bg-secondary"}`}>
                                <FileText className="h-3 w-3" />
                                {f.filename || "file"}
                              </span>
                            );
                          })}
                        </div>
                      )}
                      {text || (files.length === 0 && !isUser && <span className="text-muted-foreground italic">…</span>)}
                    </div>
                  </div>
                );
              })}

              {status === "submitted" && (
                <div className="flex justify-start">
                  <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm inline-flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" /> {t("ai.thinking")}
                  </div>
                </div>
              )}

              {error && (
                <div className="text-xs text-destructive bg-destructive/10 border border-destructive/30 rounded-md p-2">
                  {t("ai.error", { wa: SITE.whatsapp })}
                </div>
              )}
            </div>

            <form
              className="border-t border-border bg-card p-3"
              onSubmit={(e) => {
                e.preventDefault();
                void submit(input);
              }}
            >
              {pending.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {pending.map((f, i) => (
                    <span key={i} className="inline-flex items-center gap-1 rounded bg-secondary px-2 py-1 text-[11px]">
                      {f.type.startsWith("image/") ? <ImageIcon className="h-3 w-3" /> : <FileText className="h-3 w-3" />}
                      <span className="max-w-[140px] truncate">{f.name}</span>
                      <button type="button" onClick={() => setPending((p) => p.filter((_, j) => j !== i))} className="text-muted-foreground hover:text-destructive">×</button>
                    </span>
                  ))}
                </div>
              )}
              <div className="flex items-end gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  multiple
                  accept="image/*,application/pdf,.pdf,.png,.jpg,.jpeg,.webp"
                  className="hidden"
                  onChange={(e) => { onPickFiles(e.target.files); e.currentTarget.value = ""; }}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  aria-label="Attach PDF, drawing or image"
                  title="Attach PDF, drawing or image (max 15MB, up to 5 files)"
                  className="h-10 w-10 grid place-items-center rounded-md border border-input hover:border-gold text-navy"
                >
                  <Paperclip className="h-4 w-4" />
                </button>
                {hasVoice && (
                  <button
                    type="button"
                    onClick={listening ? stopListening : startListening}
                    aria-label={listening ? t("ai.voiceStop") : t("ai.voiceStart")}
                    title={listening ? t("ai.voiceStop") : t("ai.voiceStart")}
                    className={`h-10 w-10 grid place-items-center rounded-md border ${listening ? "border-red-500 text-red-600 animate-pulse" : "border-input text-navy hover:border-gold"}`}
                  >
                    {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  </button>
                )}
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void submit(input);
                    }
                  }}
                  rows={1}
                  placeholder={t("ai.placeholder")}
                  className="flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-gold min-h-[40px] max-h-32"
                  disabled={busy}
                />
                <button
                  type="submit"
                  disabled={busy || (!input.trim() && pending.length === 0)}
                  aria-label="Send"
                  className="h-10 w-10 grid place-items-center rounded-md bg-navy text-white disabled:opacity-40 hover:bg-navy/90"
                >
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                </button>
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] text-muted-foreground">
                <span>{t("ai.hint")}</span>
                {typeof window !== "undefined" && "speechSynthesis" in window && (
                  <button type="button" onClick={speakLast} className="text-navy hover:text-gold underline underline-offset-2">
                    {t("ai.speak")}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}