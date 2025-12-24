import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex items-center gap-1 bg-secondary/50 p-1 rounded-lg">
      <Globe className="w-4 h-4 text-muted-foreground ml-2 hidden sm:block" />
      {['ru', 'by', 'pl'].map((lng) => (
        <Button
          key={lng}
          variant={i18n.language === lng ? "default" : "ghost"}
          size="sm"
          onClick={() => changeLanguage(lng)}
          className={`uppercase text-xs font-bold px-3 py-1 h-8 ${
            i18n.language === lng ? "shadow-sm" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {lng}
        </Button>
      ))}
    </div>
  );
}
