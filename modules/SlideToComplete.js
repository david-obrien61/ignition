import React from 'react';
import { View, Text, PanResponder, Animated, Dimensions } from 'react-native';
import * as Haptics from 'expo-haptics';
import { ChevronsRight } from 'lucide-react-native'; 

const { width } = Dimensions.get('window');
const SLIDE_WIDTH = width * 0.85;
const BUTTON_SIZE = 64;

export default function SlideToComplete({ onComplete }) {
  const pan = React.useRef(new Animated.Value(0)).current;

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (e, gestureState) => {
        if (gestureState.dx >= 0 && gestureState.dx <= SLIDE_WIDTH - BUTTON_SIZE) {
          pan.setValue(gestureState.dx);
          // Feel the slide with haptics
          if (Math.floor(gestureState.dx) % 40 === 0) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
        }
      },
      onPanResponderRelease: (e, gestureState) => {
        if (gestureState.dx >= SLIDE_WIDTH - BUTTON_SIZE - 20) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          onComplete();
        } else {
          Animated.spring(pan, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  return (
    <View style={{ height: 80, backgroundColor: '#020617', borderRadius: 40, borderWidth: 2, borderColor: '#1e293b', justifyContent: 'center', paddingHorizontal: 8 }}>
      <Text style={{ position: 'absolute', width: '100%', textAlign: 'center', color: '#334155', fontWeight: '900', fontSize: 12 }}>
        SLIDE TO FINISH JOB
      </Text>
      <Animated.View
        {...panResponder.panHandlers}
        style={{ transform: [{ translateX: pan }], height: 64, width: 64, backgroundColor: '#10b981', borderRadius: 32, alignItems: 'center', justifyContent: 'center' }}
      >
        <ChevronsRight color="#064e3b" size={32} />
      </Animated.View>
    </View>
  );
}