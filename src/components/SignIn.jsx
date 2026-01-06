import { Text, StyleSheet, TextInput, Button, View, Alert } from "react-native";
import { useFormik } from "formik"
import * as yup from "yup";
import { globalStyles } from "../data/themes";
import { useSignIn } from "../hooks/useSignIn";
import { useState } from "react";
import { useNavigate } from "react-router-native";

const styles = StyleSheet.create({
    input: {
        margin: 12,
        borderWidth: 1
    },
    title: {
        textAlign: "center",
        fontWeight: "bold"
    },
    errorMsg: {
        color: "red",
        textAlign: "center"
    }
})

const validationSchema = yup.object().shape({
    user: yup.string().min(4, "Username can not be that short").required(),
    password: yup.string().min(3, "Password can not be that short").required()
})

const SignIn = () => {
    const [signIn, result] = useSignIn();
    const[error, setError] = useState({status: false, message : ""});
    const navigate = useNavigate();
    const formik = useFormik({
        initialValues: {
            user: "",
            password: ""
        },
        validationSchema,
        onSubmit: async values => {
            try {
                await signIn({ username: values.user, password: values.password });
                console.log(result.data.authenticate.accessToken);
                setError({
                    status: false,
                    message: ""
                });
                navigate("/");
            } catch (e) {
                setError({
                    status: true,
                    message: e.errors[0].message
                })
            }
        }
    })
    return (
        <View style={styles.container}>
            {
                error.status && <Text style={{backgroundColor: "red", fontWeight: "bold", textAlign: "center"}}>{error.message}</Text>
            }
            <Text style={[styles.title, globalStyles.text]} >Sign in</Text>
            <TextInput placeholder="Username" style={[styles.input, formik.errors.user && { borderColor: "red" }, globalStyles.text]} value={formik.values.user} onChangeText={formik.handleChange("user")} />
            {formik.touched.user && formik.errors.user && <Text style={[styles.errorMsg, globalStyles.text]}>{formik.errors.user}</Text>}
            <TextInput secureTextEntry={true} placeholder="Password" style={[styles.input, formik.errors.password && { borderColor: "red" }, globalStyles.text]} value={formik.values.password} onChangeText={formik.handleChange("password")} />
            {formik.touched.password && formik.errors.password && <Text style={[styles.errorMsg, globalStyles.text]}>{formik.errors.password}</Text>}
            <Button title="Submit" onPress={formik.handleSubmit} />
        </View>
    )
}

export default SignIn;