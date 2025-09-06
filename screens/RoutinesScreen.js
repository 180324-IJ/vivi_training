import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SectionList, Modal, TouchableHighlight } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const RoutinesScreen = ({ navigation }) => {
  
  const [routines] = useState({
    'Principiantes': [
      { 
        id: '1', 
        name: 'Rutina de Inicio', 
        duration: '15 min', 
        intensity: 'Baja',
        description: 'Rutina suave para comenzar tu viaje fitness. Perfecta para quienes recién comienzan.',
        exercises: [
          { name: 'Calentamiento articular', duration: 300, completed: false },
          { name: 'Marcha en el lugar', duration: 180, completed: false },
          { name: 'Sentadillas sin peso', duration: 180, completed: false },
          { name: 'Flexiones de rodillas', duration: 180, completed: false },
          { name: 'Estiramientos finales', duration: 180, completed: false }
        ]
      },
      { 
        id: '2', 
        name: 'Cardio Básico', 
        duration: '20 min', 
        intensity: 'Media',
        description: 'Rutina cardiovascular para mejorar tu resistencia. Perfecta para principiantes.',
        exercises: [
          { name: 'Calentamiento', duration: 300, completed: false },
          { name: 'Trotar en el lugar', duration: 300, completed: false },
          { name: 'Saltos de tijera', duration: 180, completed: false },
          { name: 'Elevación de rodillas', duration: 180, completed: false },
          { name: 'Descanso activo', duration: 120, completed: false },
          { name: 'Repetición de circuito', duration: 420, completed: false },
          { name: 'Enfriamiento', duration: 180, completed: false }
        ]
      },
    ],
    'Intermedio': [
      { 
        id: '3', 
        name: 'Fuerza Intermedia', 
        duration: '30 min', 
        intensity: 'Media',
        description: 'Rutina de fuerza para desarrollar músculo. Incluye ejercicios con peso corporal.',
        exercises: [
          { name: 'Calentamiento dinámico', duration: 300, completed: false },
          { name: 'Sentadillas con salto', duration: 180, completed: false },
          { name: 'Flexiones estándar', duration: 180, completed: false },
          { name: 'Plancha abdominal', duration: 180, completed: false },
          { name: 'Fondos de tríceps', duration: 180, completed: false },
          { name: 'Descanso', duration: 120, completed: false },
          { name: 'Segunda ronda', duration: 600, completed: false },
          { name: 'Estiramientos', duration: 240, completed: false }
        ]
      },
      { 
        id: '4', 
        name: 'Cardio Intenso', 
        duration: '25 min', 
        intensity: 'Alta',
        description: 'Rutina cardiovascular intensa para mejorar tu capacidad aeróbica.',
        exercises: [
          { name: 'Calentamiento intenso', duration: 240, completed: false },
          { name: 'Burpees', duration: 180, completed: false },
          { name: 'Mountain climbers', duration: 180, completed: false },
          { name: 'Saltos en cuclillas', duration: 180, completed: false },
          { name: 'Descanso activo', duration: 60, completed: false },
          { name: 'Repetición de circuito x3', duration: 720, completed: false },
          { name: 'Enfriamiento', duration: 180, completed: false }
        ]
      },
    ],
    'Avanzado': [
      { 
        id: '5', 
        name: 'Rutina Completa', 
        duration: '45 min', 
        intensity: 'Alta',
        description: 'Rutina completa que combina fuerza y cardio para un entrenamiento intensivo.',
        exercises: [
          { name: 'Calentamiento completo', duration: 300, completed: false },
          { name: 'Sentadillas pesadas', duration: 240, completed: false },
          { name: 'Press de banca', duration: 240, completed: false },
          { name: 'Peso muerto', duration: 240, completed: false },
          { name: 'Dominadas', duration: 180, completed: false },
          { name: 'Box jumps', duration: 180, completed: false },
          { name: 'Descanso', duration: 120, completed: false },
          { name: 'Circuito completo x4', duration: 1020, completed: false },
          { name: 'Estiramientos profundos', duration: 300, completed: false }
        ]
      },
      { 
        id: '6', 
        name: 'HIIT Challenge', 
        duration: '30 min', 
        intensity: 'Muy Alta',
        description: 'Entrenamiento HIIT de alta intensidad para maximizar quema de calorías.',
        exercises: [
          { name: 'Calentamiento explosivo', duration: 180, completed: false },
          { name: 'Sprints en el lugar', duration: 120, completed: false },
          { name: 'Descanso', duration: 60, completed: false },
          { name: 'Push-ups con palmada', duration: 120, completed: false },
          { name: 'Descanso', duration: 60, completed: false },
          { name: 'Jump squats', duration: 120, completed: false },
          { name: 'Descanso', duration: 60, completed: false },
          { name: 'Repetición de circuito x8', duration: 1200, completed: false },
          { name: 'Enfriamiento', duration: 180, completed: false }
        ]
      },
    ]
  });

  const [selectedRoutine, setSelectedRoutine] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [exerciseModalVisible, setExerciseModalVisible] = useState(false);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);

 
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
    
      if (selectedRoutine && currentExerciseIndex < selectedRoutine.exercises.length - 1) {
        const nextIndex = currentExerciseIndex + 1;
        setCurrentExerciseIndex(nextIndex);
        setTimeLeft(selectedRoutine.exercises[nextIndex].duration);
      } else {
    
        setIsActive(false);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const handleRoutinePress = (routine) => {
    setSelectedRoutine(routine);
    setModalVisible(true);
  };

  const startRoutine = () => {
    setModalVisible(false);
    setExerciseModalVisible(true);
    setCurrentExerciseIndex(0);
    setTimeLeft(selectedRoutine.exercises[0].duration);
    setIsActive(true);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const renderRoutineItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.routineItem}
      onPress={() => handleRoutinePress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.routineInfo}>
        <Text style={styles.routineName}>{item.name}</Text>
        <Text style={styles.routineDetails}>{item.duration} • {item.intensity}</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color="#6A0DAD" />
    </TouchableOpacity>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="barbell" size={28} color="#6A0DAD" />
        <Text style={styles.headerTitle}>Rutinas de Entrenamiento</Text>
      </View>

      <SectionList
        sections={[
          { title: 'Principiantes', data: routines['Principiantes'] },
          { title: 'Intermedio', data: routines['Intermedio'] },
          { title: 'Avanzado', data: routines['Avanzado'] },
        ]}
        keyExtractor={(item) => item.id}
        renderItem={renderRoutineItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
      />

      <TouchableOpacity 
        style={styles.customButton}
        onPress={() => navigation.navigate('Crear Rutina')}
        activeOpacity={0.8}
      >
        <Ionicons name="add-circle" size={24} color="white" />
        <Text style={styles.customButtonText}>Crear Rutina Personalizada</Text>
      </TouchableOpacity>

     
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedRoutine && (
              <>
                <Text style={styles.modalTitle}>{selectedRoutine.name}</Text>
                <View style={styles.modalDetails}>
                  <Text style={styles.modalDetail}><Text style={styles.bold}>Duración:</Text> {selectedRoutine.duration}</Text>
                  <Text style={styles.modalDetail}><Text style={styles.bold}>Intensidad:</Text> {selectedRoutine.intensity}</Text>
                </View>
                <Text style={styles.modalDescription}>{selectedRoutine.description}</Text>
                
                <Text style={styles.exercisesTitle}>Ejercicios incluidos:</Text>
                <ScrollView style={styles.exercisesList}>
                  {selectedRoutine.exercises.map((exercise, index) => (
                    <View key={index} style={styles.exerciseItem}>
                      <Text style={styles.exerciseName}>• {exercise.name}</Text>
                      <Text style={styles.exerciseTime}>{formatTime(exercise.duration)}</Text>
                    </View>
                  ))}
                </ScrollView>
                
                <TouchableHighlight
                  style={styles.startButton}
                  onPress={startRoutine}
                >
                  <Text style={styles.startButtonText}>Comenzar Rutina</Text>
                </TouchableHighlight>
                
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.closeButtonText}>Cerrar</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>

   
      <Modal
        animationType="slide"
        transparent={false}
        visible={exerciseModalVisible}
        onRequestClose={() => {
          setExerciseModalVisible(false);
          setIsActive(false);
        }}
      >
        {selectedRoutine && (
          <View style={styles.exerciseContainer}>
            <View style={styles.exerciseHeader}>
              <Text style={styles.exerciseRoutineName}>{selectedRoutine.name}</Text>
              <Text style={styles.exerciseProgress}>
                Ejercicio {currentExerciseIndex + 1} de {selectedRoutine.exercises.length}
              </Text>
            </View>
            
            <View style={styles.timerContainer}>
              <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
            </View>
            
            <View style={styles.currentExercise}>
              <Text style={styles.currentExerciseName}>
                {selectedRoutine.exercises[currentExerciseIndex].name}
              </Text>
            </View>
            
            <View style={styles.controls}>
              <TouchableOpacity 
                style={styles.controlButton}
                onPress={() => setIsActive(!isActive)}
              >
                <Ionicons 
                  name={isActive ? "pause" : "play"} 
                  size={30} 
                  color="white" 
                />
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.controlButton}
                onPress={() => {
                  setExerciseModalVisible(false);
                  setIsActive(false);
                }}
              >
                <Ionicons name="stop" size={30} color="white" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.nextExercises}>
              <Text style={styles.nextTitle}>Próximos ejercicios:</Text>
              {selectedRoutine.exercises.slice(currentExerciseIndex + 1, currentExerciseIndex + 4).map((exercise, index) => (
                <Text key={index} style={styles.nextExercise}>
                  • {exercise.name} ({formatTime(exercise.duration)})
                </Text>
              ))}
            </View>
          </View>
        )}
      </Modal>
    </View>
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
  listContent: {
    padding: 15,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6A0DAD',
    marginTop: 20,
    marginBottom: 10,
    backgroundColor: '#f8f8f8',
    padding: 5,
  },
  routineItem: {
    flexDirection: 'row',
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
  routineInfo: {
    flex: 1,
  },
  routineName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  routineDetails: {
    fontSize: 14,
    color: '#666',
  },
  customButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6A0DAD',
    padding: 15,
    margin: 20,
    borderRadius: 10,
  },
  customButtonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 25,
    width: '85%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6A0DAD',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  modalDetail: {
    fontSize: 16,
    color: '#555',
  },
  bold: {
    fontWeight: 'bold',
  },
  modalDescription: {
    fontSize: 16,
    color: '#444',
    marginBottom: 20,
    lineHeight: 22,
  },
  exercisesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6A0DAD',
    marginBottom: 10,
  },
  exercisesList: {
    maxHeight: 150,
    marginBottom: 15,
  },
  exerciseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  exerciseName: {
    fontSize: 16,
    color: '#555',
    flex: 2,
  },
  exerciseTime: {
    fontSize: 16,
    color: '#6A0DAD',
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'right',
  },
  startButton: {
    backgroundColor: '#6A0DAD',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  startButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  closeButton: {
    padding: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#6A0DAD',
    fontSize: 16,
  },
  // Estilos para el modal de ejercicios
  exerciseContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  exerciseHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  exerciseRoutineName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6A0DAD',
    marginBottom: 5,
  },
  exerciseProgress: {
    fontSize: 16,
    color: '#666',
  },
  timerContainer: {
    alignItems: 'center',
    marginVertical: 30,
  },
  timerText: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#6A0DAD',
  },
  currentExercise: {
    alignItems: 'center',
    marginBottom: 30,
  },
  currentExerciseName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 40,
  },
  controlButton: {
    backgroundColor: '#6A0DAD',
    padding: 15,
    borderRadius: 50,
    marginHorizontal: 15,
    width: 70,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextExercises: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
  },
  nextTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6A0DAD',
    marginBottom: 10,
  },
  nextExercise: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
});

export default RoutinesScreen;