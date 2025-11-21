import {StyleSheet, Text, View, Modal, Button, Dimensions, ImageBackground } from "react-native";
import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useState} from "react";
import AntDesign from '@expo/vector-icons/AntDesign';

export default function Index() {
  const [visible, setVisible] = useState(false)
  return (
    <ImageBackground source={require("../assets/image.jpg")}
    style={{
      flex:1,
    }}>
      <SafeAreaView
      style={styles.container}
    >
      <Text style={{color:'red',margin:10}}>Modal is Closed, click to open</Text>
      <Button  title="Show Modal" onPress={()=>setVisible(true)} />
      <Modal visible={visible} animationType="slide">
        <View 
        style={styles.modal}
        >
        <Text >Inside the Modal</Text>
          <AntDesign name="close-circle" onPress={()=>setVisible(false)} size={40} color="cyan" style={{margin:10}}/>
        </View>
      </Modal>
    </SafeAreaView>
    </ImageBackground>
  );
}
 const height = Dimensions.get('window').height;
  const width = Dimensions.get('window').width; 
const styles = StyleSheet.create({
  container: {
    flex:1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  modal:{
    backgroundColor: 'tomato',
    alignItems: 'center',
    height: height,
    width:width,
    justifyContent:'center',
  }
})