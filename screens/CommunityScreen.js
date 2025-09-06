import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CommunityScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="people" size={28} color="#6A0DAD" />
        <Text style={styles.headerTitle}>Comunidad</Text>
      </View>

      <View style={styles.eventsSection}>
        <Text style={styles.sectionTitle}>Próximos Eventos</Text>
        
        <View style={styles.eventCard}>
          <View style={styles.eventDate}>
            <Text style={styles.eventDay}>15</Text>
            <Text style={styles.eventMonth}>OCT</Text>
          </View>
          <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>Clase de Yoga al Aire Libre</Text>
            <Text style={styles.eventTime}>10:00 AM - Parque Central</Text>
          </View>
          <TouchableOpacity style={styles.eventButton}>
            <Text style={styles.eventButtonText}>Unirse</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.eventCard}>
          <View style={styles.eventDate}>
            <Text style={styles.eventDay}>20</Text>
            <Text style={styles.eventMonth}>OCT</Text>
          </View>
          <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>Maratón de Spinning</Text>
            <Text style={styles.eventTime}>5:00 PM - Estudio Principal</Text>
          </View>
          <TouchableOpacity style={styles.eventButton}>
            <Text style={styles.eventButtonText}>Unirse</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.challengesSection}>
        <Text style={styles.sectionTitle}>Desafíos Comunitarios</Text>
        
        <View style={styles.challengeCard}>
          <View style={styles.challengeHeader}>
            <Text style={styles.challengeTitle}>30 Días de Actividad</Text>
            <Text style={styles.challengeParticipants}>245 participantes</Text>
          </View>
          <Text style={styles.challengeDesc}>
            Completa al menos 30 minutos de actividad física cada día durante 30 días.
          </Text>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '65%' }]} />
            </View>
            <Text style={styles.progressText}>65% completado</Text>
          </View>
          <TouchableOpacity style={styles.challengeButton}>
            <Text style={styles.challengeButtonText}>Participar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.feedSection}>
        <Text style={styles.sectionTitle}>Actividad Reciente</Text>
        
        <View style={styles.activityCard}>
          <Image 
            source={{ uri: 'https://randomuser.me/api/portraits/women/32.jpg' }} 
            style={styles.avatar}
          />
          <View style={styles.activityContent}>
            <Text style={styles.activityText}>
              <Text style={styles.userName}>Maria García</Text> completó la rutina "Cardio Intenso"
            </Text>
            <Text style={styles.activityTime}>Hace 2 horas</Text>
          </View>
        </View>
        
        <View style={styles.activityCard}>
          <Image 
            source={{ uri: 'https://randomuser.me/api/portraits/men/22.jpg' }} 
            style={styles.avatar}
          />
          <View style={styles.activityContent}>
            <Text style={styles.activityText}>
              <Text style={styles.userName}>Carlos López</Text> alcanzó el nivel 5
            </Text>
            <Text style={styles.activityTime}>Hace 5 horas</Text>
          </View>
        </View>
        
        <View style={styles.activityCard}>
          <Image 
            source={{ uri: 'https://randomuser.me/api/portraits/women/65.jpg' }} 
            style={styles.avatar}
          />
          <View style={styles.activityContent}>
            <Text style={styles.activityText}>
              <Text style={styles.userName}>Ana Rodríguez</Text> unió al desafío "30 Días de Actividad"
            </Text>
            <Text style={styles.activityTime}>Ayer a las 3:45 PM</Text>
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
  eventsSection: {
    marginBottom: 20,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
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
  eventDate: {
    alignItems: 'center',
    marginRight: 15,
  },
  eventDay: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6A0DAD',
  },
  eventMonth: {
    fontSize: 12,
    color: '#666',
    textTransform: 'uppercase',
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  eventTime: {
    fontSize: 14,
    color: '#666',
  },
  eventButton: {
    backgroundColor: '#6A0DAD',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  eventButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  challengesSection: {
    marginBottom: 20,
  },
  challengeCard: {
    backgroundColor: 'white',
    padding: 15,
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
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  challengeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  challengeParticipants: {
    fontSize: 12,
    color: '#666',
  },
  challengeDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  progressContainer: {
    marginBottom: 15,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 5,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6A0DAD',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'right',
  },
  challengeButton: {
    backgroundColor: '#6A0DAD',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  challengeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  feedSection: {
    marginBottom: 30,
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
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
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  activityContent: {
    flex: 1,
    justifyContent: 'center',
  },
  activityText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  userName: {
    fontWeight: 'bold',
  },
  activityTime: {
    fontSize: 12,
    color: '#666',
  },
});

export default CommunityScreen;