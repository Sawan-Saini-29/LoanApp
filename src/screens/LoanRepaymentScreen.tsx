import React, { useRef, useState } from "react";
import { View, FlatList, Text, Alert, Button } from "react-native";
import EMIItem from "../components/EMIItem/EMIItem";
import PaymentSheet from "../components/PaymentSheet/PaymentSheet";
import { useNavigation } from "@react-navigation/native";

const emis = [
    { id: "1", amount: 5000, date: "20 June", status: "OVERDUE" },
    { id: "2", amount: 5000, date: "20 July", status: "UPCOMING" },
    { id: "3", amount: 5000, date: "20 Aug", status: "UPCOMING" }
];

export default function LoanRepaymentScreen() {
    const navigation: any = useNavigation();
    const sheetRef = useRef<any>(null);
    const [selectedEmi, setSelectedEmi] = useState<any>(null);

    function handlePress(emi: any) {

        if (emi.status === "OVERDUE") {
            setSelectedEmi(emi);
            sheetRef.current?.snapToIndex(0);
        } else {
            Alert.alert("View EMI details");
        }

    }

    return (

        <View style={{ padding: 20, flex: 1 }}>

            <Text
                style={{
                    fontSize: 24,
                    fontWeight: "700",
                    marginBottom: 20
                }}
            >
                Loan Repayments
            </Text>

            <FlatList
                data={emis}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <EMIItem emi={item} onPress={handlePress} />
                )}
            />
            <Button
                title="Apply for Loan"
                onPress={() => navigation.navigate("LoanForm")}
            />

            <Button
                title="KYC Screen"
                onPress={() => navigation.navigate("KYC")}
            />
            <PaymentSheet ref={sheetRef} emi={selectedEmi} />

        </View>

    );
}