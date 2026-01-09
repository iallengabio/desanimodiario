import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming
} from 'react-native-reanimated';
import ViewShot from 'react-native-view-shot';

import { scheduleOnRN } from 'react-native-worklets';
import { useHomeViewModel } from '../../viewmodel/useHomeViewModel';
import { QuoteCard } from '../components/QuoteCard';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

export const HomeScreen = () => {
  const { 
    currentQuote, 
    nextQuotePreview, 
    previousQuotePreview, 
    nextQuote, 
    previousQuote, 
    shareCurrentQuote, 
    viewShotRef 
  } = useHomeViewModel();

  const translateX = useSharedValue(0);

  // State to handle transition smoothness and avoid flashes
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayedNextPreview, setDisplayedNextPreview] = useState(nextQuotePreview);
  const [displayedPrevPreview, setDisplayedPrevPreview] = useState(previousQuotePreview);

  // Sync previews only when NOT transitioning to avoid flash of new content
  useEffect(() => {
    if (!isTransitioning) {
      setDisplayedNextPreview(nextQuotePreview);
      setDisplayedPrevPreview(previousQuotePreview);
    }
  }, [nextQuotePreview, previousQuotePreview, isTransitioning]);

  // Reset animation value when current quote changes (completed transition)
  useEffect(() => {
    translateX.value = 0;
    if (isTransitioning) {
      // Allow a frame for layout update before unlocking previews
      requestAnimationFrame(() => setIsTransitioning(false));
    }
  }, [currentQuote]);

  const handleNext = () => {
    setIsTransitioning(true);
    nextQuote();
  };

  const handlePrevious = () => {
    setIsTransitioning(true);
    previousQuote();
  };

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
    })
    .onEnd((e) => {
      const { translationX, velocityX } = e;

      if (translationX < -SWIPE_THRESHOLD || velocityX < -500) {
        // Swipe Left -> Next
        translateX.value = withTiming(-SCREEN_WIDTH * 1.5, { duration: 300 }, () => {
          scheduleOnRN(handleNext);
        });
      } else if ((translationX > SWIPE_THRESHOLD || velocityX > 500) && previousQuotePreview) {
        // Swipe Right -> Previous (only if exists)
        translateX.value = withTiming(SCREEN_WIDTH * 1.5, { duration: 300 }, () => {
          scheduleOnRN(handlePrevious);
        });
      } else {
        // Reset
        translateX.value = withSpring(0);
      }
    });

  const frontCardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
      [-15, 0, 15],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { translateX: translateX.value },
        { rotate: `${rotate}deg` }
      ],
    };
  });

  const nextPreviewStyle = useAnimatedStyle(() => {
    // Show Next Preview when swiping LEFT (translateX < 0)
    // Opacity: 1 when swiping left, 0 when swiping right
    const opacity = interpolate(
      translateX.value,
      [-1, 0], 
      [1, 1],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      translateX.value,
      [-SCREEN_WIDTH, 0],
      [1, 1],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ scale }],
      // zIndex removed to avoid hiding behind container background
    };
  });

  const prevPreviewStyle = useAnimatedStyle(() => {
    // Show Prev Preview when swiping RIGHT (translateX > 0)
    // Opacity: 1 when swiping right, 0 when swiping left
    const opacity = interpolate(
      translateX.value,
      [0, 1], 
      [0, 1],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      translateX.value,
      [0, SCREEN_WIDTH],
      [0.9, 1],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ scale }],
      // zIndex removed to avoid hiding behind container background
    };
  });

  if (!currentQuote) {
    return <View style={styles.loading}><Text>Carregando desânimo...</Text></View>;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <StatusBar style="dark" />
        
        

        <View style={styles.cardContainer}>
          {/* <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'red' }} /> */}
          {/* Background Layer: Next Quote Preview */}
          {displayedNextPreview && (
            <Animated.View style={[StyleSheet.absoluteFill, nextPreviewStyle]}>
              <QuoteCard quote={displayedNextPreview} />
            </Animated.View>
          )}

          {/* Background Layer: Previous Quote Preview */}
          {displayedPrevPreview && (
            <Animated.View style={[StyleSheet.absoluteFill, prevPreviewStyle]}>
              <QuoteCard quote={displayedPrevPreview} />
            </Animated.View>
          )}

          {/* Foreground Layer: Current Quote */}
          <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.card, frontCardStyle]}>
              <ViewShot ref={viewShotRef} options={{ format: 'jpg', quality: 0.9 }} style={{ flex: 1 }}>
                <QuoteCard quote={currentQuote} />
              </ViewShot>
            </Animated.View>
          </GestureDetector>
        </View>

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
    // Ensure cards are centered and visible
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent', // Let QuoteCard handle background
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10, // Ensure footer is above cards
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
