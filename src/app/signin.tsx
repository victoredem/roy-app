import { MyButton } from "@/components/MyButton";
import { MyInput } from "@/components/MyInput";
import { useRouter } from 'expo-router';
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {useUser} from '@/store/userStore'

export default function SignIn(){
   // const  [email, setEmail] = useState(''); 
   //const [firstName, setFirstName] = useState('');
    //const [lastName, setLastName] = useState('');
   

   const {email, firstName, lastName, updateEmail, updatefirstName, updatelastName} = useUser((state)=> state);
    const router = useRouter();
    
  const handleSignin = ()=> {
    router.push('/(tab)/home');
  };
    
  
      return(
        <SafeAreaView>
        <ScrollView>
        <View>
        <MyInput 
        value={firstName} onChangeText={(text:string) => updatefirstName(text)}
        title="First name" placeholder="Enter name"/>
        <MyInput 
        value={lastName} onChangeText={(text:string) => updatelastName(text)}
        title="last name" placeholder="Enter name"/>
        <MyInput 
        keyboardType="email-address"
        value={email} onChangeText={(text:string) => updateEmail(text)} title="email" placeholder="Enter email"/>
        <MyButton onPress={handleSignin}  title="login"/>
          <Text>firstName: {firstName}</Text>
          <Text>lastName: {lastName}</Text>
          <Text>Email: {email}</Text>
          </View>
            </ScrollView>
            </SafeAreaView>
    );
  }