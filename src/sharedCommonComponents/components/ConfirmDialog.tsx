import { Button, Modal } from 'react-bootstrap';

interface ConfirmDialogProps {
    title: string;
    text: string;
    confirmText: string;
    cancelText: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export const ConfirmDialog = (props: ConfirmDialogProps) => {
    const {
        title,
        text,
        confirmText,
        cancelText,
        onConfirm,
        onCancel,
    } = props;

    return (
        <Modal show centered onHide={onCancel} aria-labelledby="confirm-dialog-title">
            <Modal.Header closeButton>
                <Modal.Title id="confirm-dialog-title">{title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>{text}</Modal.Body>
            <Modal.Footer>
                <Button variant="outline-secondary" onClick={onCancel}>{cancelText}</Button>
                <Button variant="danger" autoFocus onClick={onConfirm}>{confirmText}</Button>
            </Modal.Footer>
        </Modal>
    );
};
