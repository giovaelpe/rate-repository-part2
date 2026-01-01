import { Text, StyleSheet, TextInput, Button, View, Alert } from "react-native";
import {useFormik} from "formik"

const styles = StyleSheet.create({
    input : {
        margin: 12,
        borderWidth: 1
    },
    title : {
        textAlign: "center",
        fontWeight: "bold"
    }
})

const SignIn = () => {
    return (
        <View>
            <Text style={styles.title} >Sign in</Text>
            <TextInput placeholder="Username" style={styles.input} id="user" />
            <TextInput secureEntry={true} placeholder="Password" id="password" style={styles.input} />
            <Button title="Submit"  />
        </View>
    )
}

export default SignIn;