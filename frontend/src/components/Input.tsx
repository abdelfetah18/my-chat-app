import { useState, type ChangeEvent, type HTMLInputTypeAttribute } from "react";

interface InputProps {
    label: string;
    defaultValue?: string;
    onChange: (value: string) => void;
    placeholder?: string;
    type: HTMLInputTypeAttribute;
    error?: string;
}

export default function Input({ label, defaultValue = "", onChange, type, placeholder = "", error }: InputProps) {
    const [value, setValue] = useState(defaultValue);

    const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setValue(value);
        onChange(value);
    }

    return (
        <div className="w-full flex flex-col gap-1">
            <div className="text-black text-base">{label}</div>
            <input
                className="w-full rounded-xl px-4 py-2 bg-white outline-none focus:border focus:border-purple-200"
                onChange={onChangeHandler}
                value={value}
                placeholder={placeholder}
                type={type}
                style={error ? {
                    border: "1px solid var(--color-red-600)"
                } : undefined}
            />
            {error && <div className="text-xs text-red-600 whitespace-pre-wrap">{error}</div>}
        </div>
    )
}