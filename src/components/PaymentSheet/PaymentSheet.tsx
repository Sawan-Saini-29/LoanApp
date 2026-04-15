import React, { forwardRef, useMemo } from "react";
import { View, Text, Button, Alert } from "react-native";
import BottomSheet from "@gorhom/bottom-sheet";
import { formatCurrency } from "../../utils/formatCurrency";

const PaymentSheet = forwardRef(({ emi }: any, ref: any) => {

    const snapPoints = useMemo(() => ["40%"], []);

    function payNow() {
        Alert.alert("Payment Successful");
    }

    return (

        <BottomSheet
            ref={ref}
            index={-1}
            snapPoints={snapPoints}
        >

            <View style={{ padding: 20 }}>

                <Text
                    style={{
                        fontSize: 22,
                        fontWeight: "700",
                        marginBottom: 10
                    }}
                >
                    Pay EMI
                </Text>

                <Text style={{ fontSize: 18 }}>
                    Amount: {formatCurrency(emi?.amount || 0)}
                </Text>

                <View style={{ marginTop: 20 }}>
                    <Button title="Pay Now" onPress={payNow} />
                </View>

            </View>

        </BottomSheet>

    );
});

export default PaymentSheet;