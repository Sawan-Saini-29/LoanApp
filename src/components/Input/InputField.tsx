import React from "react";
import { View, Text, TextInput } from "react-native";

export default function InputField({ label, error, ...props }: any) {

    return (

        <View style={{ marginBottom: 16 }}>

            <Text>
                {label}
            </Text>

            <TextInput
                style={{
                    borderWidth: 1,
                    borderColor: error ? "red" : "#ddd",
                    padding: 12,
                    borderRadius: 8
                }}
                {...props}
            />

            {error && (
                <Text style={{ color: "red" }}>
                    {error.message}
                </Text>
            )}

        </View>

    );

}