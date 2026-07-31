import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { GlassContainer } from 'expo-glass-effect'
import PanelA from '../../../components/modal-a'
import PanelB from '../../../components/modal-b'

const  ChordView = () => {
  return (
    <View>
        <GlassContainer style={styles.content}>
           <PanelA />
           <PanelB />
         </GlassContainer>
    </View>
  )
}

export default  ChordView
const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(80, 40, 160, 0.55)",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
    paddingTop: 120,
  },
});
