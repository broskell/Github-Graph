import { useState, useEffect } from 'react';
import Axios from 'axios';

const GithubInfo = () => {
    const [username, setUsername] = useState('');
    const [graphUrl, setGraphUrl] = useState('');

    useEffect(() => {
        if (!username) {
            setGraphUrl('');
            return;
        }

        const controller = new AbortController();

        const fetchGraph = async () => {
            try {
                const url = `https://github-readme-activity-graph.vercel.app/graph?username=${username}`;

                await Axios.get(url, {
                    signal: controller.signal,
                    responseType: 'blob'
                });

                setGraphUrl(url);

            } catch (error) {
                if (
                    error.name === 'AbortError' ||
                    error.code === 'ERR_CANCELED'
                ) {
                    console.log('Fetch aborted');
                } else {
                    console.error('Error fetching graph:', error);
                }
            }
        };

        fetchGraph();

        return () => {
            controller.abort();
        };

    }, [username]);

    return (
        <div>
            <h2>GithubInfo</h2>
            <div style={{ marginBottom: '20px' }}>
            <input
                type="text"
                placeholder="Enter your github username"
                onChange={(e) => setUsername(e.target.value)}
            />
            </div>
            {graphUrl && (
                <img
                    src={graphUrl}
                    alt="GitHub Activity Graph"
                    style={{ width: '100%', maxWidth: '800px' }}
                />
            )}
        </div>
    );
};

export default GithubInfo;