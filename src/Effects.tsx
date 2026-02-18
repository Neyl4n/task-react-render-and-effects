import { useState, useEffect } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const [message, setMessage] = useState('-1');

    useEffect(() => {
        setMessage('-1');

        const handleMessage = (msg: string) => {
            setMessage(msg);
        };

        subscribe(props.sourceId, handleMessage);

        return () => {
            unsubscribe(props.sourceId, handleMessage);
        };
    }, [props.sourceId]);

    return (
        <>
            {props.sourceId}: {message}
        </>
    );
}
