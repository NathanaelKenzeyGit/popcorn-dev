import type { ReactNode } from "react";

type AlertProps = {
    type: "error" | "success";
    children: ReactNode;
};

// ! Alert : un message d'erreur ou de réussite, annoncé aux lecteurs d'écran
// ? role="alert" : le lecteur d'écran lit l'erreur tout de suite
// ? role="status" : il attend d'avoir fini sa phrase
function Alert({ type, children }: AlertProps) {
    if (type === "error") {
        return (
            <div role="alert" className="alert alert-error">
                {children}
            </div>
        );
    }
    return (
        <div role="status" className="alert alert-success">
            {children}
        </div>
    );
}

export default Alert;
