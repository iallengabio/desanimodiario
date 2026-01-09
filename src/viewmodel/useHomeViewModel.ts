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
  const [history, setHistory] = useState<Quote[]>([]);
  
  // Ref para ViewShot
  const viewShotRef = useRef<ViewShot>(null);

  // Carregar primeira frase
  useEffect(() => {
    setCurrentQuote(getRandomQuoteUseCase.execute());
  }, []);

  // Timer para avanço automático
  useEffect(() => {
    const timer = setInterval(() => {
      nextQuote();
    }, 10000); // 10 segundos

    return () => clearInterval(timer);
  }, [currentQuote]); // Reinicia o timer sempre que a frase muda

  const nextQuote = useCallback(() => {
    if (currentQuote) {
      setHistory((prev) => [...prev, currentQuote]);
    }
    setCurrentQuote(getRandomQuoteUseCase.execute());
  }, [currentQuote]);

  const previousQuote = useCallback(() => {
    if (history.length === 0) return;

    const previous = history[history.length - 1];
    const newHistory = history.slice(0, -1);

    setHistory(newHistory);
    setCurrentQuote(previous);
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
    nextQuote,
    previousQuote,
    shareCurrentQuote,
    viewShotRef,
    canGoBack: history.length > 0,
  };
};
