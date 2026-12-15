import { useState, useEffect } from "react";

interface StorageOptions<T> {
    serialize?: (value: T) => string;
    deserialize?: (raw: string) => T;
}

export function useLocalStorage<T>(key: string, initialValue: T, {
        serialize = JSON.stringify,
        deserialize = JSON.parse
    }: StorageOptions<T> = {}
) {
    const [value, setValue] = useState<T>(() => {
        try {
            const raw = localStorage.getItem(key);
            return raw !== null ? deserialize(raw): initialValue;
        } catch {
            return initialValue;
        }
    })

    useEffect(() => {
        localStorage.setItem(key, serialize(value));
    }, [key, value, serialize]);

    return [value, setValue] as const;
}