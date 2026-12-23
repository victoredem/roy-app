import { KeyboardTypeOptions, Text, TextInput, View } from "react-native";

interface MyInPutPros {
    title: string;
    placeholder?: string;
    value?: string;
    onChangeText?: (text:string)=> void ;  
    keyboardType?: KeyboardTypeOptions;
    }

  export const MyInput = ({ title, placeholder, value, onChangeText, keyboardType='default' }: MyInPutPros ) =>{
    return(
    <View style={{margin: 10, padding: 20, borderColor: 'blue'}}>
          <Text>{title}</Text>
          <TextInput
          value={value}
          onChangeText={onChangeText} 
          secureTextEntry={false}
          keyboardType={keyboardType} 
          placeholder={placeholder} 
          placeholderTextColor={"red"} 
          style={{ 
            borderColor:'red', 
            borderWidth:2, 
            minHeight:30, 
            padding: 15, 
            borderRadius: 15,
            }}
            />
        </View>
    );
};