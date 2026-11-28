import mqtt from "mqtt";
import { useContext, useEffect, useRef, useState } from "react";
import UserSessionContext from "../contexts/UserSessionContext";

type RealtimeCallback<T = unknown> = (data: T) => void;

export interface RealtimeConnection {
    subscribe: <T>(topic: string, callback: RealtimeCallback<T>) => () => void;
    publish: <T>(topic: string, message: T) => void;
    isConnected: boolean;
}

export default function useRealtimeConnection() {
    const userSession = useContext(UserSessionContext);
    const mqttClientRef = useRef<mqtt.MqttClient | null>(null);
    const subscribersRef = useRef(new Map<string, Set<RealtimeCallback>>());
    const [isConnected, setIsConnected] = useState(false);

    const subscribe = <T>(
        topic: string,
        callback: RealtimeCallback<T>
    ): () => void => {
        console.log(`subscribe(topic=${topic})`);
        mqttClientRef.current?.subscribe(topic);

        let callbacks = subscribersRef.current.get(topic);

        if (!callbacks) {
            callbacks = new Set();
            subscribersRef.current.set(topic, callbacks);
        }

        callbacks.add(callback as RealtimeCallback);

        return () => {
            callbacks!.delete(callback as RealtimeCallback);

            if (callbacks!.size === 0) {
                subscribersRef.current.delete(topic);
            }
        };
    }

    const publish = <T>(topic: string, message: T): void => {
        console.log(`publish(topic=${topic})`);
        if (!mqttClientRef.current) {
            // TODO: Throw error
            return;
        }

        mqttClientRef.current.publish(topic, JSON.stringify(message));
    }

    const notify = <T>(topic: string, data: T): void => {
        subscribersRef.current.get(topic)?.forEach(callback => {
            callback(data);
        });
    }

    useEffect(() => {
        const uri = `${(import.meta.env.MODE != 'development' ? 'wss://my-chat-app.onrender.com' : `ws://${location.host.replace('3000', '4000')}`)}/ws`;

        mqttClientRef.current = mqtt.connect(uri, {
            clientId: userSession.user._id,
            username: userSession.user._id,
            password: `Bearer ${userSession.access_token}`,
            reconnectPeriod: 1000,
            
        })

        mqttClientRef.current.on('connect', () => {
            console.log('Connected to MQTT');
            setIsConnected(true);
        });

        mqttClientRef.current.on('message', (topic, message) => {
            try {
                console.log({ topic, message: message.toString() });
                const parsedMessage = JSON.parse(message.toString());
                notify(topic, parsedMessage);
            } catch (error) {
                console.error("Failed to handle realtime message", error);
            }
        });

        mqttClientRef.current.on('error', (error) => {
            setIsConnected(false);
            console.error(error);
        });

        return () => {
            mqttClientRef.current?.removeAllListeners("message");
            mqttClientRef.current?.removeAllListeners("connect");
            mqttClientRef.current?.removeAllListeners("error");

            mqttClientRef.current = null;
        }
    }, []);

    return { isConnected, subscribe, publish };
}
