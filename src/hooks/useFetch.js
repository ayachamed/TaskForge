import { useState, useEffect } from 'react';
import axios from 'axios';

export function useFetch(url) {
    const [state, setState] = useState({
        data: null,
        loading: true,
        error: null,
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(url);
                setState({ data: response.data, loading: false, error: null });
            } catch (err) {
                setState({ data: null, loading: false, error: err.message });
            }
        };

        fetchData();
    }, [url]);

    return state;
}
