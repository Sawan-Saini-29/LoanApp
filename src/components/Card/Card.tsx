import React from "react";
import { View } from "react-native";

export default function Card({ children }: any) {

    return (

        <View
            style={{
                backgroundColor: "#fff",
                padding: 16,
                borderRadius: 16,
                marginVertical: 8,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 10
            }}
        >
            {children}
        </View>

    );

}