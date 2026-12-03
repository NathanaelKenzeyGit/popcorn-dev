import { useEffect, useRef, type ReactNode } from "react";

type ConfirmDialogProps = {
    open: boolean;
    title: string;
    children: ReactNode;
    onConfirm: () => void;
    onCancel: () => void;
};
function ConfirmDialog({ open, title, children, onConfirm, onCancel }: ConfirmDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (open) {
            dialogRef.current?.showModal();
        } else {
            dialogRef.current?.close();
        }
    }, [open]);

    return (
        <dialog className="modal" ref={dialogRef} onClose={onCancel}>
            <div className="modal-box">
                <h3 className="section-title">{title}</h3>
                <p>{children}</p>
                <div className="modal-action">
                    <button type="button" className="btn btn-ghost" onClick={onCancel}>
                        Annuler
                    </button>
                    <button type="button" className="btn btn-error" onClick={onConfirm}>
                        Supprimer
                    </button>
                </div>
            </div>
        </dialog>
    );
}

export default ConfirmDialog;
