import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SpaceScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="business" size={28} color="#6A0DAD" />
        <Text style={styles.headerTitle}>Nuestro Espacio</Text>
      </View>

      <View style={styles.gallerySection}>
        <Text style={styles.sectionTitle}>Somos un equipo</Text>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.gallery}>
          <Image 
            source={require('../assets/images/comunidad1.jpg')} 
            style={styles.galleryImage}
          />
          <Image 
            source={require('../assets/images/comunidad2.jpg')} 
            style={styles.galleryImage}
          />
          <Image 
            source={require('../assets/images/comunidad3.jpg')} 
            style={styles.galleryImage}
          />
          <Image 
            source={require('../assets/images/comunidad4.jpg')} 
            style={styles.galleryImage}
          />
        </ScrollView>
      </View>

      <View style={styles.amenitiesSection}>
        <Text style={styles.sectionTitle}>Servicios</Text>
        
        <View style={styles.amenitiesGrid}>
          <View style={styles.amenityItem}>
            <Ionicons name="fitness" size={32} color="#6A0DAD" />
            <Text style={styles.amenityText}>Equipo de última generación</Text>
          </View>
          
          <View style={styles.amenityItem}>
            <Ionicons name="water" size={32} color="#3498db" />
            <Text style={styles.amenityText}>Área de hidratación</Text>
          </View>
          
          <View style={styles.amenityItem}>
            <Ionicons name="shirt" size={32} color="#2ecc71" />
            <Text style={styles.amenityText}>Vestidores con lockers</Text>
          </View>
          
          <View style={styles.amenityItem}>
            <Ionicons name="rainy" size={32} color="#9b59b6" />
            <Text style={styles.amenityText}>Regaderas</Text>
          </View>
        </View>
      </View>

      <View style={styles.hoursSection}>
        <Text style={styles.sectionTitle}>Horario de Atención</Text>
        
        <View style={styles.hoursCard}>
          <View style={styles.hourRow}>
            <Text style={styles.dayText}>Lunes - Viernes</Text>
            <Text style={styles.timeText}>5:00 AM - 11:00 PM</Text>
          </View>
          
          <View style={styles.hourRow}>
            <Text style={styles.dayText}>Sábados</Text>
            <Text style={styles.timeText}>6:00 AM - 9:00 PM</Text>
          </View>
          
          <View style={styles.hourRow}>
            <Text style={styles.dayText}>Domingos</Text>
            <Text style={styles.timeText}>7:00 AM - 8:00 PM</Text>
          </View>
        </View>
      </View>

      <View style={styles.locationSection}>
        <Text style={styles.sectionTitle}>Ubicación</Text>
        
        <View style={styles.mapContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1542744095-291d1f67b221?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1hcCUyMHBpbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60' }} 
            style={styles.mapImage}
          />
          
          <View style={styles.locationInfo}>
            <Ionicons name="location" size={24} color="#e74c3c" />
            <View style={styles.address}>
              <Text style={styles.addressText}>Av. Principal #123</Text>
              <Text style={styles.addressText}>Ciudad, Estado 12345</Text>
            </View>
          </View>
        </View>
        
        <TouchableOpacity style={styles.directionsButton}>
          <Ionicons name="navigate" size={20} color="white" />
          <Text style={styles.directionsButtonText}>Cómo llegar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contactSection}>
        <Text style={styles.sectionTitle}>Contacto</Text>
        
        <View style={styles.contactCard}>
          <View style={styles.contactItem}>
            <Ionicons name="call" size={24} color="#6A0DAD" />
            <Text style={styles.contactText}>(123) 456-7890</Text>
          </View>
          
          <View style={styles.contactItem}>
            <Ionicons name="mail" size={24} color="#6A0DAD" />
            <Text style={styles.contactText}>info@vivi-training.com</Text>
          </View>
          
          <View style={styles.contactItem}>
            <Ionicons name="logo-instagram" size={24} color="#6A0DAD" />
            <Text style={styles.contactText}>@vivi_training</Text>
          </View>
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
  gallerySection: {
    marginBottom: 20,
  },
  gallery: {
    paddingLeft: 15,
  },
  galleryImage: {
    width: 250,
    height: 180,
    borderRadius: 10,
    marginRight: 10,
  },
  amenitiesSection: {
    marginBottom: 20,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  amenityItem: {
    width: '48%',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  amenityText: {
    marginTop: 10,
    fontSize: 12,
    textAlign: 'center',
    color: '#333',
  },
  hoursSection: {
    marginBottom: 20,
  },
  hoursCard: {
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
  hourRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  dayText: {
    fontSize: 16,
    color: '#333',
  },
  timeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6A0DAD',
  },
  locationSection: {
    marginBottom: 20,
  },
  mapContainer: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  mapImage: {
    width: '100%',
    height: 200,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  address: {
    marginLeft: 10,
  },
  addressText: {
    fontSize: 14,
    color: '#333',
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6A0DAD',
    padding: 15,
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 10,
  },
  directionsButtonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  contactSection: {
    marginBottom: 30,
  },
  contactCard: {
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
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  contactText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
});

export default SpaceScreen;