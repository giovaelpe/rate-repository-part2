import {useState, useEffect} from "react";
import { API_BASEURL } from "../data/utils";

export const useRepositories = () => {
    const [repositories, setRepositories] = useState();
    const [loading, setLoading] = useState(false);
    const fetchRepositories = async () => {
        setLoading(true);
        const response = await fetch(API_BASEURL);
        const json = await response.json();
        setLoading(false);
        setRepositories(json);
    }

    useEffect(() => {
        fetchRepositories();
    },[]);

    return {repositories, loading, refetch: fetchRepositories}
}