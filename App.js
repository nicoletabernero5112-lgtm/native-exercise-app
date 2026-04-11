import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { useCallback, useContext } from 'react';
import { StyleSheet, Text, FlatList, View, Button} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

export const ExerciseContent = React.createContext(
[{name: "Push Ups", key: "1"},
  {name: "Sit Ups", key: "2"},]
)

const Stack = createNativeStackNavigator();
function RepetitionExerciseScreen({ route, navigation }) {
    let {exerciseKey} = route.params
    let exerciseList = useContext(ExerciseContent)
    let gotoExercise = useCallback(() =>{
    navigation.push("RepetitionExercise", {exerciseKey: "2",exerciseList: exerciseList, count:route.params.count+1})
  })
  let currentExercise = exerciseList.find(ex => ex.key === exerciseKey)
  return (
    <View style={styles.container}>
      <Text>{currentExercise.name} : {route.params.count}</Text>
      <Button onPress={gotoExercise} title="Go to Screen"></Button>
      <Button onPress={() => navigation.navigate("Home")} title="Return Home"></Button>
      <StatusBar style="auto" />
    </View>
  )
}
function HomeScreen({ navigation, route}) {
  let exerciseList = useContext(ExerciseContent)
  let gotoExercise = useCallback(() =>{
    navigation.navigate("RepetitionExercise", {name: "Push Ups", count : 0, exerciseList: exerciseList})
  })
  return (
    <View style={styles.container}>
      <FlatList data={exerciseList} renderItem={({ item }) =>
        <Button onPress={() => gotoExercise(item)} title={item.name}></Button>}
      />
      <StatusBar style="auto" />
    </View>
  )
}
export default function App() {
  return (
    <ExerciseContext.Provider value={{exerciseList}}>
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen}/>
        <Stack.Screen name="RepetitionExercise" component={RepetitionExerciseScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </ExerciseContext.Provider>
  )
}