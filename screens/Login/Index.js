import { useState } from "react";
import { View, TextInput } from "react-native";
import AwesomeAlert from "react-native-awesome-alerts";
import { ALERT_TYPE, Dialog } from 'react-native-alert-notification';
import Boton from "../../component/boton";
import { styles } from "./LoginStyle";

const Index = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const Ingresar = () => {
        if (email.trim() === "" || password.trim() === "") {

            Dialog.show({
                type: ALERT_TYPE.DANGER,
                title: "Error",
                textBody: "Complete el formulario ",
                button: "Oka",
                closeOnOverlayTap: false,

            });
        }
        return;        
    }


    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Correo electronico"
                placeholderTextColor="green"
                onChangeText={setEmail}
                value={email}
                keyboardType="email-address"
                autoCapitalize="none"
                editable={!loading}
            />
            <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor="green"
                onChangeText={setPassword}
                value={password}
                secureTextEntry
                editable={!loading}
            />

            <Boton text="INGRESAR" preciona={Ingresar}></Boton>
        </View>
    );

}

export default Index;