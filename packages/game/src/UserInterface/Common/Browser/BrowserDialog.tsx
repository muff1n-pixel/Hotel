import { ReactNode } from "react";
import Dialog from "../Dialog/Dialog";
import DialogContent from "../Dialog/Components/DialogContent";
import { DialogTableProps } from "../Dialog/Components/Table/DialogTable";
import { useTranslation } from "react-i18next";
import Browser from "./Browser";

export type BrowserDialogProps = {
    activeId: string | string[] | null;
    count: number;
    page: number;
    preview?: ReactNode;

    table: DialogTableProps

    hidden?: boolean;

    onSelect?: (ids: string | string[]) => void;
    selectLabel?: string;
    onPageChange?: (page: number) => void;
    onClose?: () => void;

    children?: ReactNode;
}

export default function BrowserDialog({ preview, count, table, page, activeId, hidden, children, onSelect, selectLabel, onPageChange, onClose }: BrowserDialogProps) {
    const [getTranslation] = useTranslation("common");

    return (
        <Dialog title={getTranslation("browser")} hidden={hidden} onClose={onClose} width={780} height={440} initialPosition="center">
            <DialogContent>
                <Browser preview={preview} count={count} table={table} page={page} activeId={activeId} onSelect={onSelect} selectLabel={selectLabel} onPageChange={onPageChange} onClose={onClose}>
                    {children}
                </Browser>
            </DialogContent>
        </Dialog>
    );
}
