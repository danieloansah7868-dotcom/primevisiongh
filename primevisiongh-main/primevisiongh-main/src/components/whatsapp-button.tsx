import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SITE } from "@/lib/site";

export function WhatsAppButton() {
  const { t } = useTranslation();
  const text = encodeURIComponent(t("wa.msg"));
  return (
    <a
      href={`${SITE.whatsappLink}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("wa.aria")}
      className="fixed bottom-5 right-5 z-40 h-14 w-14 grid place-items-center rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 transition-transform"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute inset-0 rounded-full animate-ping bg-[#25D366]/40" aria-hidden />
    </a>
  );
}