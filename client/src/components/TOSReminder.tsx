/**
 * TOSReminder Component - Compliance & TOS Awareness (Smart Consent & Reminders)
 * 
 * Funzionalità:
 * - Mostra estratti TOS personalizzati basati su bookmaker selezionati
 * - Checkbox "Ho letto e compreso" con validazione
 * - Gestisce consenso per versioni TOS multiple
 * - Animazioni e UI elegante per user experience
 */

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertTriangle, CheckCircle2, Clock, FileText, Shield, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { motion, AnimatePresence } from 'framer-motion';

interface TOSExcerpt {
  bookmaker: string;
  version: string;
  excerpts: string[];
}

interface ConsentRequired {
  isFirstAccessToday: boolean;
  pendingBookmakers: string[];
  expiredConsents: number;
  tosData: TOSExcerpt[];
  consentUrl: string;
}

interface TOSReminderProps {
  isOpen: boolean;
  onClose: () => void;
  consentData: ConsentRequired;
  onConsentComplete: () => void;
  userId: string;
}

interface ConsentState {
  [bookmaker: string]: {
    acknowledged: boolean;
    readComplete: boolean;
  };
}

export default function TOSReminder({ 
  isOpen, 
  onClose, 
  consentData, 
  onConsentComplete, 
  userId 
}: TOSReminderProps) {
  const { toast } = useToast();
  const [consentStates, setConsentStates] = useState<ConsentState>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentBookmakerIndex, setCurrentBookmakerIndex] = useState(0);
  const [expandedExcerpts, setExpandedExcerpts] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (consentData?.tosData) {
      const initialStates: ConsentState = {};
      consentData.tosData.forEach(tos => {
        initialStates[tos.bookmaker] = {
          acknowledged: false,
          readComplete: false
        };
      });
      setConsentStates(initialStates);
      setCurrentBookmakerIndex(0);
    }
  }, [consentData]);

  const currentTOSData = consentData?.tosData?.[currentBookmakerIndex];
  const isLastBookmaker = currentBookmakerIndex === (consentData?.tosData?.length - 1);
  const canProceedToNext = currentTOSData && consentStates[currentTOSData.bookmaker]?.acknowledged;
  const allConsentsComplete = consentData?.tosData?.every(tos => 
    consentStates[tos.bookmaker]?.acknowledged
  );

  const handleConsentChange = (bookmaker: string, acknowledged: boolean) => {
    setConsentStates(prev => ({
      ...prev,
      [bookmaker]: {
        ...prev[bookmaker],
        acknowledged,
        readComplete: acknowledged ? true : prev[bookmaker]?.readComplete || false
      }
    }));
  };

  const handleReadComplete = (bookmaker: string) => {
    setConsentStates(prev => ({
      ...prev,
      [bookmaker]: {
        ...prev[bookmaker],
        readComplete: true
      }
    }));
  };

  const toggleExcerptExpansion = (bookmaker: string) => {
    setExpandedExcerpts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(bookmaker)) {
        newSet.delete(bookmaker);
      } else {
        newSet.add(bookmaker);
        handleReadComplete(bookmaker);
      }
      return newSet;
    });
  };

  const handleNextBookmaker = () => {
    if (!canProceedToNext) return;
    
    if (isLastBookmaker) {
      handleSubmitAllConsents();
    } else {
      setCurrentBookmakerIndex(prev => prev + 1);
    }
  };

  const handlePreviousBookmaker = () => {
    if (currentBookmakerIndex > 0) {
      setCurrentBookmakerIndex(prev => prev - 1);
    }
  };

  const handleSubmitAllConsents = async () => {
    if (!allConsentsComplete) {
      toast({
        title: "Consenso richiesto",
        description: "Devi accettare tutti i termini e condizioni per continuare.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const promises = consentData.tosData.map(async (tos) => {
        const response = await apiRequest('POST', `/api/consent/${userId}/give-consent`, {
          bookmaker: tos.bookmaker,
          acknowledged: true,
          tosVersion: tos.version
        });
        return response;
      });

      await Promise.all(promises);

      toast({
        title: "Consenso registrato",
        description: `Hai accettato i termini per ${consentData.tosData.length} bookmaker.`,
        variant: "default",
      });

      onConsentComplete();

    } catch (error: any) {
      console.error('Consent submission error:', error);
      toast({
        title: "Errore nel consenso",
        description: error.message || "Si è verificato un errore durante la registrazione del consenso.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !consentData || !currentTOSData) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[90vh] overflow-hidden"
        >
          <Card className="bg-white dark:bg-gray-900 shadow-2xl border-2">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Shield className="h-6 w-6 text-blue-600" />
                  <div>
                    <CardTitle className="text-xl">
                      Termini e Condizioni - {currentTOSData.bookmaker}
                    </CardTitle>
                    <CardDescription>
                      {consentData.isFirstAccessToday 
                        ? "Revisione giornaliera dei termini di servizio" 
                        : `Aggiornamento necessario (versione ${currentTOSData.version})`
                      }
                    </CardDescription>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Progress indicator */}
              <div className="flex items-center space-x-2 mt-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Bookmaker {currentBookmakerIndex + 1} di {consentData.tosData.length}
                </span>
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-blue-600"
                    initial={{ width: 0 }}
                    animate={{ 
                      width: `${((currentBookmakerIndex + 1) / consentData.tosData.length) * 100}%` 
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              {/* Status badges */}
              <div className="flex flex-wrap gap-2 mt-3">
                {consentData.isFirstAccessToday && (
                  <Badge variant="outline" className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>Controllo giornaliero</span>
                  </Badge>
                )}
                {consentData.expiredConsents > 0 && (
                  <Badge variant="destructive" className="flex items-center space-x-1">
                    <AlertTriangle className="h-3 w-3" />
                    <span>Consensi scaduti: {consentData.expiredConsents}</span>
                  </Badge>
                )}
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <FileText className="h-3 w-3" />
                  <span>Versione {currentTOSData.version}</span>
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* TOS excerpts */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">
                    Estratti principali - {currentTOSData.bookmaker}
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleExcerptExpansion(currentTOSData.bookmaker)}
                  >
                    {expandedExcerpts.has(currentTOSData.bookmaker) 
                      ? "Chiudi dettagli" 
                      : "Leggi dettagli completi"
                    }
                  </Button>
                </div>

                <AnimatePresence>
                  {expandedExcerpts.has(currentTOSData.bookmaker) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ScrollArea className="h-64 w-full border rounded-lg p-4">
                        <div className="space-y-3">
                          {currentTOSData.excerpts.map((excerpt, index) => (
                            <motion.div
                              key={index}
                              initial={{ x: -20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: index * 0.1 }}
                              className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                            >
                              <p className="text-sm leading-relaxed">{excerpt}</p>
                            </motion.div>
                          ))}
                        </div>
                      </ScrollArea>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!expandedExcerpts.has(currentTOSData.bookmaker) && (
                  <div className="grid gap-2">
                    {currentTOSData.excerpts.slice(0, 2).map((excerpt, index) => (
                      <div 
                        key={index} 
                        className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <p className="text-sm leading-relaxed line-clamp-2">{excerpt}</p>
                      </div>
                    ))}
                    {currentTOSData.excerpts.length > 2 && (
                      <p className="text-xs text-gray-500 italic">
                        ... e altri {currentTOSData.excerpts.length - 2} punti importanti
                      </p>
                    )}
                  </div>
                )}
              </div>

              <Separator />

              {/* Consent checkbox */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-4 border rounded-lg bg-blue-50 dark:bg-blue-950/20">
                  <Checkbox
                    id={`consent-${currentTOSData.bookmaker}`}
                    checked={consentStates[currentTOSData.bookmaker]?.acknowledged || false}
                    onCheckedChange={(checked) => 
                      handleConsentChange(currentTOSData.bookmaker, checked as boolean)
                    }
                    disabled={!consentStates[currentTOSData.bookmaker]?.readComplete}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <label 
                      htmlFor={`consent-${currentTOSData.bookmaker}`}
                      className="text-sm font-medium leading-relaxed cursor-pointer"
                    >
                      Ho letto e compreso i termini e condizioni di {currentTOSData.bookmaker} 
                      (versione {currentTOSData.version}) e accetto di essere vincolato dai 
                      suddetti termini per un periodo di 90 giorni.
                    </label>
                    
                    {!consentStates[currentTOSData.bookmaker]?.readComplete && (
                      <p className="text-xs text-amber-600 dark:text-amber-400 mt-2">
                        Devi leggere i dettagli completi prima di poter dare il consenso.
                      </p>
                    )}
                    
                    {consentStates[currentTOSData.bookmaker]?.acknowledged && (
                      <div className="flex items-center space-x-1 mt-2 text-green-600 dark:text-green-400">
                        <CheckCircle2 className="h-4 w-4" />
                        <span className="text-xs">Consenso registrato</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4">
                <Button 
                  variant="outline" 
                  onClick={handlePreviousBookmaker}
                  disabled={currentBookmakerIndex === 0}
                >
                  Precedente
                </Button>

                <div className="flex items-center space-x-2">
                  {consentData.tosData.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentBookmakerIndex
                          ? 'bg-blue-600'
                          : index < currentBookmakerIndex
                          ? 'bg-green-600'
                          : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>

                <Button
                  onClick={handleNextBookmaker}
                  disabled={!canProceedToNext || isSubmitting}
                  className="min-w-24"
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Invio...</span>
                    </div>
                  ) : isLastBookmaker ? (
                    'Completa'
                  ) : (
                    'Successivo'
                  )}
                </Button>
              </div>

              {/* Summary for all bookmakers */}
              {consentData.tosData.length > 1 && (
                <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h4 className="text-sm font-medium mb-2">Riepilogo consensi:</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {consentData.tosData.map((tos) => (
                      <div 
                        key={tos.bookmaker}
                        className="flex items-center space-x-2 text-xs"
                      >
                        {consentStates[tos.bookmaker]?.acknowledged ? (
                          <CheckCircle2 className="h-3 w-3 text-green-600" />
                        ) : (
                          <div className="h-3 w-3 border border-gray-400 rounded-full" />
                        )}
                        <span>{tos.bookmaker}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}