import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useThemeColors } from '@/state/theme/ThemeContext';
export default function HabitCard({name,streak,reminderTime,onPress}){
  const colors = useThemeColors();
  return(<Pressable style={[styles.card,{borderColor:colors.border,backgroundColor:colors.card}]} onPress={onPress}>
    <View style={styles.circle}><Text style={{fontSize:14}}>✓</Text></View>
    <View style={{flex:1}}>
      <Text style={[styles.name,{color:colors.text}]}>{name}</Text>
      <Text style={[styles.details]}>{`Серія: ${streak} днів · ${reminderTime}`}</Text>
    </View>
  </Pressable>);
}
const styles=StyleSheet.create({
  card:{flexDirection:'row',alignItems:'center',borderRadius:12,padding:12,marginVertical:6,alignSelf:'stretch',borderWidth:1, gap:12, marginHorizontal:16},
  circle:{width:32,height:32,borderRadius:16,backgroundColor:'#E6FFE6',justifyContent:'center',alignItems:'center'},
  name:{fontSize:16,fontWeight:'600'},
  details:{fontSize:12,color:'#666',marginTop:2}
});
