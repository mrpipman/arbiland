import { ReactNode } from "react";
import { useSession } from "@/lib/auth";
import UpgradeModal from "./UpgradeModal";
import { usePaidAccess } from "@/hooks/usePaidAccess";

interface PaywallProps {
  children: ReactNode;
  requiredPlan?: "starter" | "pro" | "enterprise";
  feature?: string;
  fallback?: ReactNode;
  className?: string;
}

export default function Paywall({ 
  children, 
  requiredPlan = "pro", 
  feature,
  fallback,
  className 
}: PaywallProps) {
  const { session } = useSession();
  const { hasAccess, showUpgradeModal, setShowUpgradeModal } = usePaidAccess(requiredPlan);

  // Se l'utente non è autenticato, mostra il fallback o nasconde il contenuto
  if (!session) {
    return fallback ? <div className={className}>{fallback}</div> : null;
  }

  // Se l'utente ha accesso, mostra il contenuto
  if (hasAccess) {
    return <div className={className}>{children}</div>;
  }

  // Se non ha accesso, mostra il fallback o trigger del paywall
  return (
    <>
      <div className={className}>
        {fallback || (
          <div className="p-6 text-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-2 border-dashed border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {feature ? `${feature} è una funzione Pro` : "Funzione Pro Richiesta"}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Sblocca questa funzione avanzata con un upgrade al piano {requiredPlan === "enterprise" ? "Enterprise" : "Pro"}.
              </p>
              <button
                onClick={() => setShowUpgradeModal(true)}
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Fai l'Upgrade
              </button>
            </div>
          </div>
        )}
      </div>

      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        requiredPlan={requiredPlan}
        feature={feature}
      />
    </>
  );
}