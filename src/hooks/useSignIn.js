import { useMutation } from "@apollo/client/react";
import { LOGIN } from "../graphql/mutations";
import useAuthStorage from "./useAuthStorage.js";
import { useApolloClient } from "@apollo/client/react";

export const useSignIn = () => {
    const [mutate, result] = useMutation(LOGIN);
    const authStorage = useAuthStorage();
    const apolloClient = useApolloClient();

    const signIn = async ({ username, password }) => {
        try {
            const response = await mutate({
                variables: {
                    credentials: {
                        username,
                        password
                    }
                }
            });
            await authStorage.setAccessToken(result.data.authenticate.accessToken);
            apolloClient.resetStore();

        } catch (e) {
            console.log(JSON.stringify(e, null, 2));
            throw e
        }
    }

    return [signIn, result]
}