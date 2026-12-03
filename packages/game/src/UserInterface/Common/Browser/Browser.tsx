import { Fragment, ReactNode } from "react";
import Dialog from "../Dialog/Dialog";
import DialogContent from "../Dialog/Components/DialogContent";
import DialogTable, { DialogTableProps } from "../Dialog/Components/Table/DialogTable";
import DialogButton from "../Dialog/Components/Button/DialogButton";
import { useTranslation } from "react-i18next";

export type BrowserProps = {
    activeId: string | string[] | null;
    count: number;
    page: number;
    preview?: ReactNode;

    table: DialogTableProps

    onSelect?: (ids: string | string[]) => void;
    selectLabel?: string;
    onPageChange?: (page: number) => void;
    onClose?: () => void;

    children?: ReactNode;
}

export default function Browser({ preview, count, table, page, activeId, children, onSelect, selectLabel, onPageChange, onClose }: BrowserProps) {
    const [getTranslation] = useTranslation("common");
    const hasActiveId = Array.isArray(activeId) ? activeId.length > 0 : Boolean(activeId);

    return (
        <div style={{
            flex: 1,

            display: "flex",
            flexDirection: "column",
            gap: 8,
        }}>
            {(preview) && (
                <Fragment>
                    {preview}

                    <div style={{
                        height: 1,
                        background: "#CCCCCC"
                    }}/>
                </Fragment>
            )}

            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: 10
            }}>
                {children}
            </div>

            <DialogTable
                {...table}
                activeId={activeId}/>

            <div style={{
                display: "flex",
                justifyContent: "space-between",

                alignItems: "center",

                fontSize: 12
            }}>
                <div style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 5
                }}>
                    {(count > 20) && (
                        <div style={{ cursor: "pointer" }} onClick={() => onPageChange?.(Math.max(page - 1, 0))}><b>{"<"}</b></div>
                    )}

                    <div>{getTranslation("page_count", { current: page + 1, total: Math.floor((count) / 20) + 1 })}</div>

                    {(count > 20) && (
                        <div style={{ cursor: "pointer" }} onClick={() => onPageChange?.(Math.min(page + 1, Math.floor((count) / 20)))}><b>{">"}</b></div>
                    )}
                </div>

                {(onSelect) && (
                    <div style={{
                        display: "flex",
                        justifyContent: "flex-end"
                    }}>
                        <DialogButton disabled={!hasActiveId} onClick={() => {
                            if(hasActiveId && activeId) {
                                onSelect?.(activeId);
                                onClose?.();
                            }
                        }}>{selectLabel ?? getTranslation("select")}</DialogButton>
                    </div>
                )}
            </div>
        </div>
    );
}
