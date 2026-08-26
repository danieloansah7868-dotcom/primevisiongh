import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";
import { LANGUAGES, type LangCode } from "@/lib/i18n";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ variant = "solid" }: { variant?: "solid" | "ghost" }) {
  const { i18n, t } = useTranslation();
  const current = LANGUAGES.find((l) => l.code === (i18n.resolvedLanguage as LangCode)) ?? LANGUAGES[0];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("lang.label")}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-sm px-2 py-1.5 text-xs font-medium transition-colors",
          variant === "solid"
            ? "border border-input hover:border-gold text-foreground"
            : "text-white/85 hover:text-gold",
        )}
      >
        <Globe className="h-3.5 w-3.5" />
        <span>{current.native}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[140px]">
        {LANGUAGES.map((l) => (
          <DropdownMenuItem
            key={l.code}
            onClick={() => void i18n.changeLanguage(l.code)}
            className={cn(current.code === l.code && "font-semibold text-navy")}
          >
            {l.native}
            <span className="ml-auto text-[10px] text-muted-foreground uppercase">{l.code}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}