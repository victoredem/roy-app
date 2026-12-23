
import { MyInput } from "@/components/MyInput";
import { useUser } from '@/store/userStore';
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home(){
     const { email, firstName, } = useUser((state)=> state);
    return(
        <SafeAreaView>
        <ScrollView>
        <View>
        <Text style= {{ fontSize:24 }}>
            welcome to Home page {firstName}
        </Text>
        <Text style= {{ fontSize:24 }}>
            your email is:  {email}
        </Text>
          </View>
            </ScrollView>
            </SafeAreaView>
    );
}