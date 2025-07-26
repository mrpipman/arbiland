import { Badge } from "@/components/ui/badge";
import { usePWA } from "@/hooks/use-pwa";
import { Smartphone, Globe, Download } from "lucide-react";

export default function NativeStatusIndicator() {
  const { capabilities } = usePWA();

  const getStatusIcon = () => {
    if (capabilities.isNative) {
      return <Smartphone className="h-4 w-4" />;
    } else if (capabilities.isInstalled) {
      return <Download className="h-4 w-4" />;
    } else {
      return <Globe className="h-4 w-4" />;
    }
  };

  const getStatusText = () => {
    if (capabilities.isNative) {
      return `Native ${capabilities.platform}`;
    } else if (capabilities.isInstalled) {
      return "PWA Installed";
    } else {
      return "Web Browser";
    }
  };

  const getStatusVariant = (): "default" | "secondary" | "destructive" | "outline" => {
    if (capabilities.isNative) {
      return "default";
    } else if (capabilities.isInstalled) {
      return "secondary";
    } else {
      return "outline";
    }
  };

  return (
    <Badge variant={getStatusVariant()} className="flex items-center gap-1 text-xs">
      {getStatusIcon()}
      <span>{getStatusText()}</span>
    </Badge>
  );
}