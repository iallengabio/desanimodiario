import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';
import ViewShot from 'react-native-view-shot';

import { useHomeViewModel } from '../../viewmodel/useHomeViewModel';
import { QuoteCard } from '../components/QuoteCard';

export const HomeScreen = () => {
  const { currentQuote, nextQuote, previousQuote, shareCurrentQuote, viewShotRef, canGoBack } = useHomeViewModel();

  const swipeGesture = Gesture.Pan()
    .onEnd((e) => {
      if (e.translationX < -50) {
        // Swipe Left -> Next (Avançar)
        runOnJS(nextQuote)();
      } else if (e.translationX > 50) {
        // Swipe Right -> Previous (Voltar)
        runOnJS(previousQuote)();
      }
    });

  if (!currentQuote) {
    return <View style={styles.loading}><Text>Carregando desânimo...</Text></View>;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <StatusBar style="dark" />
        
        <GestureDetector gesture={swipeGesture}>
          <View style={styles.cardContainer}>
            <ViewShot ref={viewShotRef} options={{ format: 'jpg', quality: 0.9 }} style={{ flex: 1 }}>
              <QuoteCard quote={currentQuote} />
            </ViewShot>
          </View>
        </GestureDetector>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.shareButton} onPress={shareCurrentQuote}>
            <Ionicons name="share-social" size={24} color="#FFF" />
            <Text style={styles.shareText}>Compartilhar Desgraça</Text>
          </TouchableOpacity>
        </View>
      </View>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContainer: {
    flex: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareButton: {
    flexDirection: 'row',
    backgroundColor: '#333',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  shareText: {
    color: '#FFF',
    fontWeight: 'bold',
    marginLeft: 10,
  },
});
