import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PackScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="bag" size={28} color="#6A0DAD" />
        <Text style={styles.headerTitle}>Paquetes y Membresías</Text>
      </View>

      <View style={styles.currentPlan}>
        <Text style={styles.sectionTitle}>Tu Plan Actual</Text>
        
        <View style={styles.planCard}>
          <View style={styles.planHeader}>
            <Text style={styles.planName}>Plan Básico</Text>
            <View style={styles.planBadge}>
              <Text style={styles.planBadgeText}>Activo</Text>
            </View>
          </View>
          
          <View style={styles.planFeatures}>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#2ecc71" />
              <Text style={styles.featureText}>Acceso a rutinas básicas</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#2ecc71" />
              <Text style={styles.featureText}>Seguimiento de progreso</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="close-circle" size={20} color="#e74c3c" />
              <Text style={styles.featureTextDisabled}>Clases en vivo ilimitadas</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="close-circle" size={20} color="#e74c3c" />
              <Text style={styles.featureTextDisabled}>Entrenador personal</Text>
            </View>
          </View>
          
          <View style={styles.planFooter}>
            <Text style={styles.planPrice}>$19.99/mes</Text>
            <TouchableOpacity style={styles.upgradeButton}>
              <Text style={styles.upgradeButtonText}>Mejorar Plan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.availablePlans}>
        <Text style={styles.sectionTitle}>Planes Disponibles</Text>
        
        <View style={styles.planOption}>
          <View style={styles.planOptionHeader}>
            <Text style={styles.planOptionName}>Plan Premium</Text>
            <Text style={styles.planOptionPrice}>$39.99/mes</Text>
          </View>
          
          <View style={styles.planFeatures}>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#2ecc71" />
              <Text style={styles.featureText}>Todas las rutinas avanzadas</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#2ecc71" />
              <Text style={styles.featureText}>Clases en vivo ilimitadas</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#2ecc71" />
              <Text style={styles.featureText}>Plan nutricional personalizado</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="close-circle" size={20} color="#e74c3c" />
              <Text style={styles.featureTextDisabled}>Entrenador personal</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.selectButton}>
            <Text style={styles.selectButtonText}>Seleccionar</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.planOption}>
          <View style={styles.planOptionHeader}>
            <Text style={styles.planOptionName}>Plan VIP</Text>
            <Text style={styles.planOptionPrice}>$79.99/mes</Text>
          </View>
          
          <View style={styles.planFeatures}>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#2ecc71" />
              <Text style={styles.featureText}>Todo lo del plan Premium</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#2ecc71" />
              <Text style={styles.featureText}>Entrenador personal 1:1</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#2ecc71" />
              <Text style={styles.featureText}>Evaluaciones físicas mensuales</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#2ecc71" />
              <Text style={styles.featureText}>Acceso prioritario a eventos</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.selectButtonVIP}>
            <Text style={styles.selectButtonText}>Seleccionar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.promotions}>
        <Text style={styles.sectionTitle}>Promociones Especiales</Text>
        
        <View style={styles.promoCard}>
          <View style={styles.promoBadge}>
            <Text style={styles.promoBadgeText}>20% OFF</Text>
          </View>
          
          <Text style={styles.promoTitle}>Plan Anual Premium</Text>
          <Text style={styles.promoDesc}>Ahorra 20% al pagar anualmente</Text>
          
          <View style={styles.promoPriceContainer}>
            <Text style={styles.promoOldPrice}>$479.88</Text>
            <Text style={styles.promoNewPrice}>$383.90/año</Text>
          </View>
          
          <TouchableOpacity style={styles.promoButton}>
            <Text style={styles.promoButtonText}>Obtener Oferta</Text>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6A0DAD',
    marginBottom: 15,
    marginLeft: 15,
    marginTop: 20,
  },
  currentPlan: {
    marginBottom: 20,
  },
  planCard: {
    backgroundColor: 'white',
    padding: 20,
    marginHorizontal: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  planBadge: {
    backgroundColor: '#2ecc71',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  planBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  planFeatures: {
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureText: {
    marginLeft: 10,
    color: '#333',
  },
  featureTextDisabled: {
    marginLeft: 10,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  planFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6A0DAD',
  },
  upgradeButton: {
    backgroundColor: '#6A0DAD',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
  },
  upgradeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  availablePlans: {
    marginBottom: 20,
  },
  planOption: {
    backgroundColor: 'white',
    padding: 20,
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  planOptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  planOptionName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  planOptionPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6A0DAD',
  },
  selectButton: {
    backgroundColor: '#6A0DAD',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  selectButtonVIP: {
    backgroundColor: '#FFD700',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  selectButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  promotions: {
    marginBottom: 30,
  },
  promoCard: {
    backgroundColor: 'white',
    padding: 20,
    marginHorizontal: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
    position: 'relative',
  },
  promoBadge: {
    position: 'absolute',
    top: -10,
    right: 20,
    backgroundColor: '#e74c3c',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  promoBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  promoDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  promoPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  promoOldPrice: {
    fontSize: 16,
    color: '#999',
    textDecorationLine: 'line-through',
    marginRight: 10,
  },
  promoNewPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6A0DAD',
  },
  promoButton: {
    backgroundColor: '#6A0DAD',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  promoButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default PackScreen;