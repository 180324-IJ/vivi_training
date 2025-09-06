import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveUserData = async (userData) => {
  try {
    await AsyncStorage.setItem('userData', JSON.stringify(userData));
    return true;
  } catch (e) {
    console.error('Error saving user data', e);
    return false;
  }
};

export const loadUserData = async () => {
  try {
    const data = await AsyncStorage.getItem('userData');
    return data !== null ? JSON.parse(data) : null;
  } catch (e) {
    console.error('Error loading user data', e);
    return null;
  }
};

export const saveWaterData = async (waterCount) => {
  try {
    await AsyncStorage.setItem('dailyWater', waterCount.toString());
    return true;
  } catch (e) {
    console.error('Error saving water data', e);
    return false;
  }
};

export const loadWaterData = async () => {
  try {
    const data = await AsyncStorage.getItem('dailyWater');
    return data !== null ? parseInt(data) : 0;
  } catch (e) {
    console.error('Error loading water data', e);
    return 0;
  }
};