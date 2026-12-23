import { myStyles } from "@/styles/main";
import { Pressable, Text} from "react-native";

interface MyButtonPros {
    title: string;
    onPress?: ()=> void
  };

export const MyButton = ({title, onPress}: MyButtonPros ) => {
 return (
    <Pressable onPress={onPress} style={myStyles.button}>
      <Text style={myStyles.buttonText}>{title}</Text>
    </Pressable>
 );
};