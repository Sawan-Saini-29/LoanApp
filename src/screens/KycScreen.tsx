import React from "react";
import { View, Button, Image, Alert } from "react-native";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";

export default function KycScreen() {

    const [image, setImage] = React.useState<any>(null);

    const openCamera = async () => {
        try {

            const response = await launchCamera({
                mediaType: "photo",
                quality: 0.7,
            });

            if (response.didCancel) {
                console.log("User cancelled camera");
                return;
            }

            if (response.errorCode) {
                Alert.alert("Camera Error", response.errorMessage || "Something went wrong");
                return;
            }

            if (response.assets && response.assets.length > 0) {
                setImage(response.assets[0].uri);
            }

        } catch (error) {
            console.error("Camera exception:", error);
            Alert.alert("Error", "Failed to open camera");
        }
    };

    return (

        <View style={{ padding: 20 }}>

            <Button
                title="Capture ID"
                onPress={openCamera}
            />

            {image && (

                <Image
                    source={{ uri: image }}
                    style={{
                        width: 200,
                        height: 200,
                        marginTop: 20
                    }}
                />

            )}

        </View>

    );

}