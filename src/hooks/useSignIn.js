import { useMutation } from "@apollo/client/react";
import { LOGIN } from "../graphql/mutations";
import useAuthStorage from "./useAuthStorage.js";
import { useApolloClient } from "@apollo/client/react";

export const useSignIn = () => {
    const [mutate, result] = useMutation(LOGIN, {
        onCompleted: async () => {
            await authStorage.setAccessToken(result.data.authenticate.accessToken);
            await apolloClient.resetStore();
        }
    });
    const authStorage = useAuthStorage();
    const apolloClient = useApolloClient();

    const signIn = async ({ username, password }) => {
        const response = await mutate({
            variables: {
                credentials: {
                    username,
                    password
                }
            }
        });

    }

    return [signIn, result]
}