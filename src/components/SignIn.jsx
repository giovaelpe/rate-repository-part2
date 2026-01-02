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
    const formik = useFormik({
        initialValues : {
            user: "",
            password: ""
        },
        onSubmit : values => {
            console.log(`User is: ${values.user} and Password is ${values.password}`)
        }
    })
    return (
        <View>
            <Text style={styles.title} >Sign in</Text>
            <TextInput placeholder="Username" style={styles.input}  value={formik.values.user} onChangeText={formik.handleChange("user")} />
            <TextInput secureTextEntry={true} placeholder="Password" style={styles.input} value={formik.values.password} onChangeText={formik.handleChange("password")} />
            <Button title="Submit" onPress={formik.handleSubmit} />
        </View>
    )
}

export default SignIn;