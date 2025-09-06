import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ProgressBar = ({ value, label, color = '#6A0DAD' }) => (
  <View style={styles.progressContainer}>
    <Text style={styles.progressLabel}>{label}</Text>
    <View style={styles.progressBar}>
      <View style={[styles.progressFill, { width: `${Math.min(value * 100, 100)}%`, backgroundColor: color }]} />
    </View>
    <Text style={styles.progressText}>{Math.round(Math.min(value * 100, 100))}%</Text>
  </View>
);

const styles = StyleSheet.create({
  progressContainer: {
    marginBottom: 15,
  },
  progressLabel: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  progressBar: {
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    marginBottom: 5,
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'right',
  },
});

export default ProgressBar;