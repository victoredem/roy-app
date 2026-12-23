
import { myStyles } from "@/styles/main";
import { Image, ScrollView, Text, View, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Card } from '@/components/Card';
import { MyButton } from "@/components/MyButton";
import { MyInput } from "@/components/MyInput";
import {useRouter} from 'expo-router'


export default function HomeScreen() {
  
const router = useRouter();
  
const handleCard = ()=> {
    alert("card pressed"); 
  };
  
  const handleSignin = ()=>{
    router.push('/signin')
}

  return (
    <SafeAreaView>
      <ScrollView>
       <ScrollView style={{maxHeight:300}} horizontal>
      <Card onPress={handleCard}>
        <Text> Goodbye </Text>
      </Card>


      <MyButton  title="signin"/>
        <Card>
        <Text> Goodbye </Text>
      </Card>
      
      <MyButton onPress={handleSignin}  title="login"/>
        
        <Card>
        <Text> Goodbye </Text>
      </Card>
        
        <Card>
        <Text> Goodbye </Text>
        </Card>
        
        <ScrollView>

        <View 
        style={{flex: 1, justifyContent: "center", alignItems:"center"}}>

        <Image
        source={require("@/assets/images/tutorial-web.png")}
       style={myStyles.royimag}/>

      <Card>
        <Text> Goodbye </Text>
      </Card>
      
        <Image 
        source={{
          uri:("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOunnQaJXz6kj6jrgCItXF9omt2DTEtJ5NIeYNJ6HTFg&s=10")
        }}
        style={[myStyles.royimag, { alignSelf: "center" }]}
        />
            </View>
            </ScrollView>
          </ScrollView>
       
        
        <View>
        <MyInput title="First name" placeholder="Enter name"/>
        <MyInput title="last name" placeholder="Enter name"/>
        <MyInput title="email" placeholder="Enter email"/>
          </View>
      </ScrollView>
      </SafeAreaView>);
};

