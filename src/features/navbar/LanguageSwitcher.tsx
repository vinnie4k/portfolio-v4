import { dnt, useTranslation } from "eqqo-react";
import { Globe, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const languages = [
  { code: "en", name: "English" },
  { code: "en-gb", name: "English (GB)" },
  { code: "en-us", name: "English (US)" },
  { code: "ace", name: "Bahsa Acèh" },
  { code: "af", name: "Afrikaans" },
  { code: "an", name: "Aragonés" },
  { code: "ar", name: "العربية" },
  { code: "as", name: "অসমীয়া" },
  { code: "ay", name: "Aymar aru" },
  { code: "az", name: "Azərbaycanca" },
  { code: "ba", name: "Башҡортса" },
  { code: "be", name: "Беларуская" },
  { code: "bg", name: "Български" },
  { code: "bho", name: "भोजपुरी" },
  { code: "bn", name: "বাংলা" },
  { code: "br", name: "Brezhoneg" },
  { code: "bs", name: "Bosanski" },
  { code: "ca", name: "Català" },
  { code: "ceb", name: "Cebuano" },
  { code: "ckb", name: "کوردیی ناوەندی" },
  { code: "cs", name: "Čeština" },
  { code: "cy", name: "Cymraeg" },
  { code: "da", name: "Dansk" },
  { code: "de", name: "Deutsch" },
  { code: "de-ch", name: "Deutsch (CH)" },
  { code: "de-de", name: "Deutsch (DE)" },
  { code: "el", name: "Ελληνικά" },
  { code: "eo", name: "Esperanto" },
  { code: "es", name: "Español" },
  { code: "es-419", name: "Español (LA)" },
  { code: "es-es", name: "Español (ES)" },
  { code: "et", name: "Eesti" },
  { code: "eu", name: "Euskara" },
  { code: "fa", name: "فارسی" },
  { code: "fi", name: "Suomi" },
  { code: "fr", name: "Français" },
  { code: "fr-ca", name: "Français (CA)" },
  { code: "fr-fr", name: "Français (FR)" },
  { code: "ga", name: "Gaeilge" },
  { code: "gl", name: "Galego" },
  { code: "gn", name: "Avañe'ẽ" },
  { code: "gom", name: "कोंकणी" },
  { code: "gu", name: "ગુજરાતી" },
  { code: "ha", name: "Hausa" },
  { code: "he", name: "עברית" },
  { code: "hi", name: "हिन्दी" },
  { code: "hr", name: "Hrvatski" },
  { code: "ht", name: "Kreyòl ayisyen" },
  { code: "hu", name: "Magyar" },
  { code: "hy", name: "Հայերեն" },
  { code: "id", name: "Bahasa Indonesia" },
  { code: "ig", name: "Igbo" },
  { code: "is", name: "Íslenska" },
  { code: "it", name: "Italiano" },
  { code: "ja", name: "日本語" },
  { code: "jv", name: "Basa Jawa" },
  { code: "ka", name: "ქართული" },
  { code: "kk", name: "Қазақ тілі" },
  { code: "kmr", name: "Kurdî (Kurmancî)" },
  { code: "ko", name: "한국어" },
  { code: "ky", name: "Кыргызча" },
  { code: "la", name: "Latina" },
  { code: "lb", name: "Lëtzebuergesch" },
  { code: "lmo", name: "Lombard" },
  { code: "ln", name: "Lingála" },
  { code: "lt", name: "Lietuvių" },
  { code: "lv", name: "Latviešu" },
  { code: "mai", name: "मैथिली" },
  { code: "mg", name: "Malagasy" },
  { code: "mi", name: "Te Reo Māori" },
  { code: "mk", name: "Македонски" },
  { code: "ml", name: "മലയാളം" },
  { code: "mn", name: "Монгол" },
  { code: "mr", name: "मराठी" },
  { code: "ms", name: "Bahasa Melayu" },
  { code: "mt", name: "Malti" },
  { code: "my", name: "မြန်မာ" },
  { code: "nb", name: "Norsk Bokmål" },
  { code: "ne", name: "नेपाली" },
  { code: "nl", name: "Nederlands" },
  { code: "oc", name: "Occitan" },
  { code: "om", name: "Afaan Oromoo" },
  { code: "pa", name: "ਪੰਜਾਬੀ" },
  { code: "pag", name: "Pangasinan" },
  { code: "pam", name: "Kapampangan" },
  { code: "pl", name: "Polski" },
  { code: "prs", name: "دری" },
  { code: "ps", name: "پښتو" },
  { code: "pt", name: "Português" },
  { code: "pt-br", name: "Português (BR)" },
  { code: "pt-pt", name: "Português (PT)" },
  { code: "qu", name: "Runa Simi" },
  { code: "ro", name: "Română" },
  { code: "ru", name: "Русский" },
  { code: "sa", name: "संस्कृतम्" },
  { code: "scn", name: "Sicilianu" },
  { code: "sk", name: "Slovenčina" },
  { code: "sl", name: "Slovenščina" },
  { code: "sq", name: "Shqip" },
  { code: "sr", name: "Српски" },
  { code: "st", name: "Sesotho" },
  { code: "su", name: "Basa Sunda" },
  { code: "sv", name: "Svenska" },
  { code: "sw", name: "Kiswahili" },
  { code: "ta", name: "தமிழ்" },
  { code: "te", name: "తెలుగు" },
  { code: "tg", name: "Тоҷикӣ" },
  { code: "th", name: "ไทย" },
  { code: "tk", name: "Türkmençe" },
  { code: "tl", name: "Tagalog" },
  { code: "tn", name: "Setswana" },
  { code: "tr", name: "Türkçe" },
  { code: "ts", name: "Xitsonga" },
  { code: "tt", name: "Татарча" },
  { code: "uk", name: "Українська" },
  { code: "ur", name: "اردو" },
  { code: "uz", name: "Oʻzbekcha" },
  { code: "vi", name: "Tiếng Việt" },
  { code: "wo", name: "Wolof" },
  { code: "xh", name: "isiXhosa" },
  { code: "yi", name: "ייִדיש" },
  { code: "yue", name: "粵語" },
  { code: "zh", name: "中文" },
  { code: "zh-hans", name: "简体中文" },
  { code: "zh-hant", name: "繁體中文" },
  { code: "zu", name: "isiZulu" },
];

export default function LanguageSwitcher() {
  const { switchLanguage, currentLanguage, isLoading } = useTranslation();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [loadingLanguage, setLoadingLanguage] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleLanguageSelect = async (langCode: string) => {
    if (langCode === currentLanguage || isLoading || loadingLanguage !== null) {
      return;
    }
    setLoadingLanguage(langCode);
    try {
      await switchLanguage(langCode);
      setIsOpen(false);
    } finally {
      setLoadingLanguage(null);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex flex-row gap-0 rounded-full border border-gray-200 clickable relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => setIsOpen(!isOpen)}
        disabled={isLoading || loadingLanguage !== null}
        aria-label="Select language"
      >
        <Globe className="size-4 my-1.5 mx-2 z-10 transition-colors text-gray-400" />
      </button>

      <div
        className={`absolute right-0 w-48 max-h-96 rounded-lg border border-gray-200 bg-gray-50 shadow-lg z-50 overflow-y-auto transition-all duration-200 ease-out ${
          isOpen
            ? "opacity-100 top-full mt-2 pointer-events-auto"
            : "opacity-0 top-0 pointer-events-none"
        }`}
      >
        {languages.map((lang) => (
          <button
            key={lang.code}
            className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center gap-2 ${
              currentLanguage === lang.code
                ? "bg-gray-100 text-gray-900 font-medium"
                : "text-gray-700 hover:bg-gray-100"
            }`}
            onClick={() => handleLanguageSelect(lang.code)}
            disabled={
              isLoading ||
              loadingLanguage !== null ||
              lang.code === currentLanguage
            }
          >
            {dnt(lang.name)}
            {loadingLanguage === lang.code && (
              <Loader2 className="size-3 animate-spin text-gray-400 ml-auto" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
