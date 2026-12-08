import type { ReactNode } from "react";

type FieldProps = {
    id: string;
    label: string;
    hint?: string;
    error?: string;
    children: ReactNode;
};

// ! Field : un champ de formulaire avec son libellé, son aide et son message d'erreur
function Field({ id, label, hint, error, children }: FieldProps) {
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
            {error && (
                <p id={`${id}-error`} className="hint-error">
                    {error}
                </p>
            )}
        </div>
    );
}

export default Field;
