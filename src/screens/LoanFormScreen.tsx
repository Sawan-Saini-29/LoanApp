import React from "react";
import { View, Button, Alert } from "react-native";
import useMultiStepForm from "../hooks/useMultiStepForm";
import ProgressIndicator from "../components/ProgressIndicator/ProgressIndicator";

export default function LoanFormScreen() {

    const { step, next, back } = useMultiStepForm();

    return (

        <View style={{ padding: 20 }}>

            <ProgressIndicator step={step} />

            {step === 0 && (
                <View>
                    <Button title="Next" onPress={next} />
                </View>
            )}

            {step === 1 && (
                <View>
                    <Button title="Next" onPress={next} />
                    <Button title="Back" onPress={back} />
                </View>
            )}

            {step === 2 && (
                <View>
                    <Button title="Submit" onPress={() => Alert.alert("Submitted")} />
                    <Button title="Back" onPress={back} />
                </View>
            )}

        </View>

    );
}