import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProgressBar from '../components/ProgressBar';
import { loadUserData } from '../utils/storage';

const ProgressScreen = () => {
  const [userData, setUserData] = useState({
    workoutsCompleted: 0,
    level: 1,
    points: 0
  });

  useEffect(() => {
    loadUserData().then(data => {
      if (data) setUserData(data);
    });
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="stats-chart" size={28} color="#6A0DAD" />
        <Text style={styles.headerTitle}>Mi Progreso</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userData.workoutsCompleted}</Text>
            <Text style={styles.statLabel}>Entrenamientos</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>Nvl {userData.level}</Text>
            <Text style={styles.statLabel}>Nivel</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{userData.points}</Text>
            <Text style={styles.statLabel}>Puntos</Text>
          </View>
        </View>
      </View>

      <View style={styles.progressSection}>
        <Text style={styles.sectionTitle}>Progreso General</Text>
        
        <ProgressBar 
          value={Math.min(userData.workoutsCompleted / 20, 1)} 
          label="Entrenamientos Completados" 
          color="#6A0DAD"
        />
        
        <ProgressBar 
          value={Math.min(userData.points % 100 / 100, 1)} 
          label={`Progreso al Nivel ${userData.level + 1}`}
          color="#FFD700"
        />
      </View>

      <View style={styles.achievementsSection}>
        <Text style={styles.sectionTitle}>Logros</Text>
        
        <View style={styles.achievementsGrid}>
          <View style={styles.achievementItem}>
            <Ionicons name="trophy" size={24} color="#FFD700" />
            <Text style={styles.achievementText}>Primer Entrenamiento</Text>
          </View>
          
          <View style={styles.achievementItem}>
            <Ionicons name="trophy" size={24} color="#FFD700" />
            <Text style={styles.achievementText}>Entrenador Consistente</Text>
          </View>
          
          <View style={styles.achievementItem}>
            <Ionicons name="trophy-outline" size={24} color="#CCC" />
            <Text style={styles.achievementTextLocked}>Profesional del Fitness</Text>
          </View>
        </View>
      </View>

      <View style={styles.historySection}>
        <Text style={styles.sectionTitle}>Historial de Entrenamientos</Text>
        
        <View style={styles.historyItem}>
          <Ionicons name="barbell" size={20} color="#6A0DAD" />
          <Text style={styles.historyText}>Rutina de Inicio - 15 min</Text>
          <Text style={styles.historyDate}>Hoy</Text>
        </View>
        
        <View style={styles.historyItem}>
          <Ionicons name="barbell" size={20} color="#6A0DAD" />
          <Text style={styles.historyText}>Cardio Básico - 20 min</Text>
          <Text style={styles.historyDate}>Ayer</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6A0DAD',
    marginLeft: 10,
  },
  statsContainer: {
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 12,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6A0DAD',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  progressSection: {
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6A0DAD',
    marginBottom: 15,
  },
  achievementsSection: {
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementItem: {
    width: '48%',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  achievementText: {
    marginTop: 5,
    fontSize: 12,
    textAlign: 'center',
    color: '#333',
  },
  achievementTextLocked: {
    marginTop: 5,
    fontSize: 12,
    textAlign: 'center',
    color: '#CCC',
  },
  historySection: {
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  historyText: {
    flex: 1,
    marginLeft: 10,
    color: '#333',
  },
  historyDate: {
    color: '#666',
    fontSize: 12,
  },
});

export default ProgressScreen;