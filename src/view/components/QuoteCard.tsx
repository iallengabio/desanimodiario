import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { Quote } from '../../model/entities/Quote';

interface QuoteCardProps {
  quote: Quote;
}

const { width } = Dimensions.get('window');

export const QuoteCard: React.FC<QuoteCardProps> = ({ quote }) => {
  return (
    <View style={[styles.container, { backgroundColor: quote.backgroundColor }]}>
      <Text style={styles.text}>{quote.text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    width: width,
  },
  text: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    lineHeight: 40,
  },
});
