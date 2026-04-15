import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoanRepaymentScreen from "../screens/LoanRepaymentScreen";
import LoanFormScreen from "../screens/LoanFormScreen";
import KycScreen from "../screens/KycScreen";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {

    return (
        <NavigationContainer>
            <Stack.Navigator>

                <Stack.Screen
                    name="Repayments"
                    component={LoanRepaymentScreen}
                />

                <Stack.Screen
                    name="LoanForm"
                    component={LoanFormScreen}
                />

                <Stack.Screen
                    name="KYC"
                    component={KycScreen}
                />

            </Stack.Navigator>
        </NavigationContainer>
    );

}