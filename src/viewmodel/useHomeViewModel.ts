import { useCallback, useEffect, useRef, useState } from 'react';
import ViewShot from 'react-native-view-shot';
import { container } from '../di/container';
import { Quote } from '../model/entities/Quote';
import { GetRandomQuoteUseCase } from '../usecase/GetRandomQuoteUseCase';
import { ShareQuoteUseCase } from '../usecase/ShareQuoteUseCase';

export const useHomeViewModel = () => {
  // Injeção de Dependências
  const getRandomQuoteUseCase = new GetRandomQuoteUseCase(container.quoteRepository);
  const shareQuoteUseCase = new ShareQuoteUseCase(container.shareService);

  // Estados
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [nextQuotePreview, setNextQuotePreview] = useState<Quote | null>(null);
  const [history, setHistory] = useState<Quote[]>([]);
  
  // Ref para ViewShot
  const viewShotRef = useRef<ViewShot>(null);

  // Carregar primeira frase e preview
  useEffect(() => {
    setCurrentQuote(getRandomQuoteUseCase.execute());
    setNextQuotePreview(getRandomQuoteUseCase.execute());
  }, []);

  // Timer para avanço automático
  useEffect(() => {
    const timer = setInterval(() => {
      nextQuote();
    }, 10000); // 10 segundos

    return () => clearInterval(timer);
  }, [currentQuote, nextQuotePreview]); // Dependências atualizadas

  const nextQuote = useCallback(() => {
    if (currentQuote) {
      setHistory((prev) => [...prev, currentQuote]);
    }
    // O próximo vira o atual
    if (nextQuotePreview) {
      setCurrentQuote(nextQuotePreview);
    } else {
      // Fallback caso preview não esteja pronto (raro)
      setCurrentQuote(getRandomQuoteUseCase.execute());
    }
    // Gera um novo preview
    setNextQuotePreview(getRandomQuoteUseCase.execute());
  }, [currentQuote, nextQuotePreview]);

  const previousQuote = useCallback(() => {
    if (history.length === 0) return;

    const previous = history[history.length - 1];
    const newHistory = history.slice(0, -1);

    setHistory(newHistory);
    setCurrentQuote(previous);
    // Ao voltar, o "próximo" (que era o atual antes de voltarmos) é perdido
    // e geramos um novo "futuro" aleatório, conforme regra RN02.
    setNextQuotePreview(getRandomQuoteUseCase.execute());
  }, [history]);

  const shareCurrentQuote = useCallback(async () => {
    if (viewShotRef.current && viewShotRef.current.capture) {
      try {
        const uri = await viewShotRef.current.capture();
        await shareQuoteUseCase.execute(uri);
      } catch (error) {
        console.error('Erro ao compartilhar:', error);
      }
    }
  }, [shareQuoteUseCase]);

  return {
    currentQuote,
    nextQuotePreview,
    previousQuotePreview: history.length > 0 ? history[history.length - 1] : null,
    nextQuote,
    previousQuote,
    shareCurrentQuote,
    viewShotRef,
    canGoBack: history.length > 0,
  };
};
