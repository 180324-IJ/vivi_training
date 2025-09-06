import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { loadWaterData, saveWaterData } from '../utils/storage';

const NutritionScreen = () => {
  const [dailyWater, setDailyWater] = useState(0);

  useEffect(() => {
    loadWaterData().then(water => {
      setDailyWater(water);
    });
  }, []);

  const addWater = async () => {
    const newWaterCount = dailyWater + 1;
    setDailyWater(newWaterCount);
    await saveWaterData(newWaterCount);
  };

  const resetWater = async () => {
    setDailyWater(0);
    await saveWaterData(0);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="nutrition" size={28} color="#6A0DAD" />
        <Text style={styles.headerTitle}>Nutrición e Hidratación</Text>
      </View>

      <View style={styles.waterSection}>
        <Text style={styles.sectionTitle}>Hidratación Diaria</Text>
        
        <View style={styles.waterContainer}>
          <View style={styles.waterVisual}>
            {[...Array(8)].map((_, i) => (
              <View 
                key={i} 
                style={[
                  styles.waterGlass, 
                  i < dailyWater && styles.waterGlassFilled
                ]}
              >
                <Ionicons 
                  name="water" 
                  size={24} 
                  color={i < dailyWater ? "#3498db" : "#ccc"} 
                />
              </View>
            ))}
          </View>
          
          <Text style={styles.waterText}>
            {dailyWater} de 8 vasos consumidos hoy
          </Text>
          
          <View style={styles.waterButtons}>
            <TouchableOpacity 
              style={styles.waterButton}
              onPress={addWater}
              disabled={dailyWater >= 8}
            >
              <Ionicons name="add" size={20} color="white" />
              <Text style={styles.waterButtonText}>Agregar Vaso</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.waterResetButton}
              onPress={resetWater}
            >
              <Ionicons name="refresh" size={20} color="#e74c3c" />
              <Text style={styles.waterResetText}>Reiniciar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.tipsSection}>
        <Text style={styles.sectionTitle}>Consejos de Hidratación</Text>
        
        <View style={styles.tipCard}>
          <Ionicons name="bulb" size={20} color="#FFD700" />
          <Text style={styles.tipText}>
            Bebe un vaso de agua al despertarte para activar tu metabolismo
          </Text>
        </View>
        
        <View style={styles.tipCard}>
          <Ionicons name="bulb" size={20} color="#FFD700" />
          <Text style={styles.tipText}>
            Mantén una botella de agua visible durante el día
          </Text>
        </View>
        
        <View style={styles.tipCard}>
          <Ionicons name="bulb" size={20} color="#FFD700" />
          <Text style={styles.tipText}>
            Bebe agua antes, durante y después del ejercicio
          </Text>
        </View>
      </View>

      <View style={styles.nutritionSection}>
        <Text style={styles.sectionTitle}>Consejos de Nutrición</Text>
        
        <View style={styles.nutritionCard}>
          <Ionicons name="restaurant" size={20} color="#2ecc71" />
          <Text style={styles.nutritionText}>
            Consume proteínas después de entrenar para recuperación muscular
          </Text>
        </View>
        
        <View style={styles.nutritionCard}>
          <Ionicons name="restaurant" size={20} color="#2ecc71" />
          <Text style={styles.nutritionText}>
            Incluye frutas y verduras en cada comida
          </Text>
        </View>
        
        <View style={styles.nutritionCard}>
          <Ionicons name="restaurant" size={20} color="#2ecc71" />
          <Text style={styles.nutritionText}>
            Planifica tus comidas con anticipación
          </Text>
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
  waterSection: {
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
  waterContainer: {
    alignItems: 'center',
  },
  waterVisual: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  waterGlass: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
  },
  waterGlassFilled: {
    backgroundColor: '#e1f5fe',
  },
  waterText: {
    fontSize: 18,
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  waterButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  waterButton: {
    flexDirection: 'row',
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginRight: 10,
  },
  waterButtonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 5,
  },
  waterResetButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e74c3c',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  waterResetText: {
    color: '#e74c3c',
    fontWeight: 'bold',
    marginLeft: 5,
  },
  tipsSection: {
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
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff9e6',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  tipText: {
    marginLeft: 10,
    color: '#333',
    flex: 1,
  },
  nutritionSection: {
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
  nutritionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  nutritionText: {
    marginLeft: 10,
    color: '#333',
    flex: 1,
  },
});

export default NutritionScreen;