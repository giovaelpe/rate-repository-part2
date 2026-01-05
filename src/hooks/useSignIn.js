import { useMutation } from "@apollo/client/react";
import { LOGIN } from "../graphql/mutations";

export const useSignIn = () => {
    const [mutate, result] = useMutation(LOGIN);

    const signIn = async ({ username, password }) => {
        try {
            const response = await mutate({
                variables: {
                    credentials: {
                        username,
                        password
                    }
                }
            })
        } catch (e) {
            console.log(JSON.stringify(e, null, 2));
            throw e
        }
    }

    return [signIn, result]
}