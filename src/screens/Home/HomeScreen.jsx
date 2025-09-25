import React, { useMemo } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '@/navigation/screens';
import HabitCard from '@/components/composite/HabitCard';
import CustomButton from '@/components/ui/CustomButton';
import { useSelector } from 'react-redux';
import { useThemeColors, useTheme } from '@/state/theme/ThemeContext';

export default function HomeScreen(){
  const navigation=useNavigation();
  const colors = useThemeColors();
  const { theme, toggleTheme } = useTheme();
  const habits = useSelector(state => state.habits);
  const header = useMemo(()=>(
    <View style={{paddingHorizontal:16,paddingTop:8, paddingBottom:4, flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
      <Text style={{fontSize:18,fontWeight:'700',color:colors.text}}>Мої звички</Text>
      <CustomButton variant="secondary" title={theme==='light'?'Dark':'Light'} onPress={toggleTheme} />
    </View>
  ),[colors.text, theme, toggleTheme]);

  return(
    <View style={[styles.container,{backgroundColor:colors.bg}]}>
      {header}
      <FlatList
        data={habits}
        keyExtractor={(i)=>i.id}
        renderItem={({item})=>(
          <HabitCard name={item.name} streak={item.streak} reminderTime={item.reminderTime} onPress={()=>navigation.navigate(SCREENS.HABIT_DETAILS,{habitId:item.id})} />
        )}
        ListEmptyComponent={<Text style={{textAlign:'center',color:'#666',marginTop:24}}>Немає звичок</Text>}
        contentContainerStyle={{paddingBottom:120}}
      />
      <View style={styles.fab}><CustomButton title="Додати" onPress={()=>navigation.navigate(SCREENS.ADD_HABIT)} /></View>
    </View>
  );
}
const styles=StyleSheet.create({container:{flex:1},fab:{position:'absolute',right:16,bottom:24}});
