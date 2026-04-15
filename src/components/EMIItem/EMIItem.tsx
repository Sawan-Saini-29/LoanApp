import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { formatCurrency } from "../../utils/formatCurrency";

export default function EMIItem({ emi, onPress }: any) {

    const isOverdue = emi.status === "OVERDUE";

    return (

        <TouchableOpacity
            onPress={() => onPress(emi)}
            style={{
                backgroundColor: "#fff",
                padding: 20,
                borderRadius: 18,
                marginBottom: 16,

                shadowColor: "#000",
                shadowOpacity: 0.08,
                shadowRadius: 12,
                elevation: 4,

                borderLeftWidth: 6,
                borderLeftColor: isOverdue ? "#EF4444" : "#2563EB"
            }}
        >

            <Text
                style={{
                    fontSize: 24,
                    fontWeight: "700",
                    marginBottom: 6
                }}
            >
                {formatCurrency(emi.amount)}
            </Text>

            <Text style={{ color: "#64748B", marginBottom: 8 }}>
                Due on {emi.date}
            </Text>

            <Text
                style={{
                    color: isOverdue ? "#EF4444" : "#22C55E",
                    fontWeight: "600"
                }}
            >
                {isOverdue ? "Overdue" : "Upcoming"}
            </Text>

        </TouchableOpacity>

    );
}