import type { ReactNode } from "react";

type FieldProps = {
    id: string;
    label: string;
    hint?: string;
    children: ReactNode;
};

function Field({ id, label, hint, children }: FieldProps) {
    return (
        <div className="fieldset">
            <label htmlFor={id} className="fieldset-legend">
                {label}
            </label>
            {children}
            {hint && (
                <p id={`${id}-hint`} className="label whitespace-normal">
                    {hint}
                </p>
            )}
        </div>
    );
}

export default Field;
