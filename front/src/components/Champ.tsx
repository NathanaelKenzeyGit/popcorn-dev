import type { ReactNode } from "react";

type ChampProps = {
    id: string;
    label: string;
    aide?: string;
    children: ReactNode;
};

function Champ({ id, label, aide, children }: ChampProps) {
    return (
        <div className="fieldset">
            <label htmlFor={id} className="fieldset-legend">
                {label}
            </label>
            {children}
            {aide && (
                <p id={`${id}-aide`} className="label whitespace-normal">
                    {aide}
                </p>
            )}
        </div>
    );
}

export default Champ;
