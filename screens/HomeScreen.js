import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProgressBar from '../components/ProgressBar';
import { loadUserData, loadWaterData } from '../utils/storage';

const HomeScreen = ({ navigation }) => {
  const [userData, setUserData] = useState({
    workoutsCompleted: 0,
    level: 1,
    points: 0
  });
  const [dailyWater, setDailyWater] = useState(0);

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    const userData = await loadUserData();
    const waterData = await loadWaterData();
    
    if (userData) setUserData(userData);
    setDailyWater(waterData);
  };

  return (
    <ScrollView style={styles.container}>
  
      <View style={styles.header}>
        <Ionicons name="barbell" size={28} color="#6A0DAD" />
        <Text style={styles.headerTitle}>Vivi Training</Text>
        <View style={styles.pointsContainer}>
          <Ionicons name="star" size={20} color="#FFD700" />
          <Text style={styles.pointsText}>{userData.points} pts</Text>
        </View>
      </View>

    
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="barbell" size={32} color="#6A0DAD" />
          <Text style={styles.statNumber}>{userData.workoutsCompleted}</Text>
          <Text style={styles.statLabel}>Entrenamientos</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="water" size={32} color="#3498db" />
          <Text style={styles.statNumber}>{dailyWater}/8</Text>
          <Text style={styles.statLabel}>Vasos de agua</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="trophy" size={32} color="#FFD700" />
          <Text style={styles.statNumber}>Nvl {userData.level}</Text>
          <Text style={styles.statLabel}>Nivel</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="speedometer" size={32} color="#e74c3c" />
          <Text style={styles.statNumber}>24.5</Text>
          <Text style={styles.statLabel}>BMI</Text>
        </View>
      </View>

      
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
        
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Rutinas')}
          >
            <Ionicons name="barbell" size={24} color="#6A0DAD" />
            <Text style={styles.actionButtonText}>Comenzar Entrenamiento</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Nutrición')}
          >
            <Ionicons name="water" size={24} color="#3498db" />
            <Text style={styles.actionButtonText}>Registrar Agua</Text>
          </TouchableOpacity>
        </View>
      </View>

    
      <View style={styles.progressSection}>
        <Text style={styles.sectionTitle}>Mi Progreso</Text>
        
        <ProgressBar 
          value={Math.min(userData.workoutsCompleted / 10, 1)} 
          label="Progreso de Entrenamientos" 
          color="#6A0DAD"
        />
        <ProgressBar 
          value={Math.min(userData.points % 100 / 100, 1)} 
          label={`Progreso al Nivel ${userData.level + 1}`}
          color="#FFD700"
        />
        <ProgressBar 
          value={Math.min(dailyWater / 8, 1)} 
          label="Hidratación Diaria" 
          color="#3498db"
        />
      </View>

      
      <View style={styles.preciousLine}>
        <Text style={styles.sectionTitle}>Línea Preciada</Text>
        <View style={styles.lineButtons}>
          <TouchableOpacity 
            style={styles.lineButton}
            onPress={() => navigation.navigate('Rutinas')}
          >
            <Text style={styles.lineButtonText}>Rutinas</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.lineButton}
            onPress={() => navigation.navigate('Espacio')}
          >
            <Text style={styles.lineButtonText}>Espacio</Text>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6A0DAD',
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  pointsText: {
    marginLeft: 5,
    fontWeight: 'bold',
    color: '#333',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 15,
  },
  statCard: {
    width: '48%',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6A0DAD',
    marginVertical: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  quickActions: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6A0DAD',
    marginBottom: 15,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionButtonText: {
    marginLeft: 10,
    fontWeight: 'bold',
    color: '#333',
  },
  progressSection: {
    padding: 15,
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  preciousLine: {
    padding: 15,
  },
  lineButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  lineButton: {
    backgroundColor: '#6A0DAD',
    padding: 15,
    borderRadius: 10,
    width: '45%',
    alignItems: 'center',
  },
  lineButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default HomeScreen;