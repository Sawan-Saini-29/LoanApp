import React from "react";
import { View, Text } from "react-native";

export default function ProgressIndicator({ step }: any) {

    const steps = ["Personal", "Address", "Review"];

    return (

        <View
            style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 30
            }}
        >

            {steps.map((item, index) => (

                <View key={index}>

                    <Text
                        style={{
                            fontWeight: step === index ? "700" : "400"
                        }}
                    >
                        {item}
                    </Text>

                </View>

            ))}

        </View>

    );
}