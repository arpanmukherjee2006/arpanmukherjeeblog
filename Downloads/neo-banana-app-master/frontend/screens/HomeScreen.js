import { View, Text, TouchableOpacity, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { Video } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import * as Font from 'expo-font';
import { useFonts, Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Background Video */}
      <Video
        source={require('../assets/home.mp4')}
        style={styles.backgroundVideo}
        shouldPlay
        isLooping
        isMuted
        resizeMode="cover"
      />

      {/* Gradient Overlay */}
      <LinearGradient
        colors={['transparent', 'rgb(255, 255, 255)', 'rgba(255, 255, 255, 0.8)']}
        style={styles.gradient}
        locations={[0, 0.8, 1]}
      />

      {/* Content */}
      <View style={styles.content}>
        {/* Main Heading */}
        <Text style={styles.heading}>
         Dreamora
        </Text>

        {/* Subheading */}
        <Text style={styles.subheading}>
          Turn your selfie into trending AI styles without typing a single prompt.
          Just pick a style → upload → get magic.
        </Text>

        {/* Continue Button */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => navigation.navigate('Generate')}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundVideo: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: width,
    height: height,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: height * 0.7,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingBottom: 80,
  },
  heading: {
    fontSize: 70,
    fontFamily: 'Poppins',
    fontWeight:'bold',
    color: '#FF6B35',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  subheading: {
    fontSize: 12,
    fontFamily: 'montserrat',
    fontWeight:'bold',
    color: 'black',
    textAlign: 'center',
    marginBottom: 35,
    paddingHorizontal: 10,
  },
  continueButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 16,
    paddingHorizontal: 125,
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#FF6B35',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
});
