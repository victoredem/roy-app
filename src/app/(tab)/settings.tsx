
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, View, Text} from "react-native";
import { MyInput} from "@/components/MyInput"

export default function Settings(){
    return(
        <SafeAreaView>
        <ScrollView>
        <View>   
        <MyInput title="First name" placeholder="Enter name"/>
        <Text style= {{fontSize:30}}>
            welcome to Settings page
        </Text>
          </View>
            </ScrollView>
            </SafeAreaView>
    )
}