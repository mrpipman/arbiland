import { useTranslation } from 'react-i18next';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe } from "lucide-react";

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'yo', name: 'Yoruba', nativeName: 'Yorùbá' }
];

interface LanguageSelectorProps {
  variant?: 'card' | 'inline';
  showTitle?: boolean;
}

export function LanguageSelector({ variant = 'card', showTitle = true }: LanguageSelectorProps) {
  const { i18n, t } = useTranslation();

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
    localStorage.setItem('language', languageCode);
    
    // Set document direction for RTL languages
    const isRTL = languageCode === 'ar';
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  };

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const SelectComponent = (
    <Select value={i18n.language} onValueChange={handleLanguageChange}>
      <SelectTrigger className="w-full bg-white/5 border-white/10 text-white">
        <SelectValue>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            <span>{currentLanguage.nativeName}</span>
          </div>
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="bg-[#0B193D] border-white/10">
        {languages.map((language) => (
          <SelectItem 
            key={language.code} 
            value={language.code}
            className="text-white hover:bg-white/10 focus:bg-white/10"
          >
            <div className="flex items-center gap-2">
              <span className="font-medium">{language.nativeName}</span>
              <span className="text-gray-400 text-sm">({language.name})</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );

  if (variant === 'inline') {
    return SelectComponent;
  }

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Globe className="w-5 h-5" />
          {showTitle && t('settings.language')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {SelectComponent}
          <p className="text-sm text-gray-400">
            {t('settings.languageDescription')}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default LanguageSelector;