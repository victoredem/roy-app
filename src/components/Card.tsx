import React from "react"
import { Pressable,} from "react-native"
import { myStyles } from "@/styles/main";

type CardPros = {
    children : React.ReactNode,
    onPress? : () => void,
    //tite : string
};

export const Card: React.FC<CardPros> = ({children, onPress }) => {
    return (
        <Pressable onPress={onPress} style={myStyles.card}>{children}
        </Pressable>
    );
};