import DialogScrollArea from "@UserInterface/Common/Dialog/Components/Scroll/DialogScrollArea";
import FlexLayout from "@UserInterface/Common/Layouts/FlexLayout";
import { CSSProperties, Fragment, ReactNode, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export type DialogTableProps = {
    activeId?: any;
    style?: CSSProperties;

    flex?: number[];
    columns?: string[];
    empty?: ReactNode;
    items?: {
        id: any;
        preview?: ReactNode;
        values: ReactNode[];
        tools?: ReactNode;
        onClick?: () => void;
    }[];

    tools?: ReactNode;
};

export default function DialogTable({ empty, style, activeId, flex, columns, items, tools }: DialogTableProps) {
    const [getTranslation] = useTranslation("common");
    const [_activeId, setActiveId] = useState<string | null>(null);

    useEffect(() => {
        if (!items) {
            return;
        }

        const listener = (event: KeyboardEvent) => {
            if (event.key === "ArrowDown") {
                event.preventDefault();

                const currentIndex = items.findIndex((item) => item.id === _activeId);

                if (currentIndex !== -1 && currentIndex !== items?.length - 1) {
                    const nextItem = items[currentIndex + 1];

                    nextItem?.onClick?.();
                    setActiveId(nextItem.id);
                }
            }
            else if (event.key === "ArrowUp") {
                event.preventDefault();

                const currentIndex = items.findIndex((item) => item.id === _activeId);

                if (currentIndex !== -1 && currentIndex !== 0) {
                    const nextItem = items[currentIndex - 1];

                    nextItem?.onClick?.();
                    setActiveId(nextItem.id);
                }
            }
        };

        document.addEventListener("keydown", listener);

        return () => {
            document.removeEventListener("keydown", listener);
        };
    }, [items, _activeId]);

    return (
        <div style={{
            flex: 1,

            border: "1px solid #5D5D5A",
            borderRadius: 6,

            background: "#FFF",

            display: "flex",
            flexDirection: "column",

            padding: 4,
            gap: 4,

            ...style
        }}>
            {(columns) && (
                <Fragment>
                    <div style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 5,
                        padding: 4
                    }}>
                        {columns.map((column, index) => (
                            <div key={column} style={{
                                flex: flex?.[index] ?? 1
                            }}>
                                <div style={{
                                    color: "#000",
                                    fontFamily: "Ubuntu Bold",
                                    fontSize: 12
                                }}>
                                    {column}
                                </div>
                            </div>
                        ))}
                        {(Boolean(tools) || Boolean(items?.some((item) => item.tools))) && (
                            <div style={{
                                flex: "0 0 40px",
                                minWidth: 40,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "flex-end",
                                gap: 5
                            }}>
                                {tools}
                            </div>
                        )}
                    </div>

                    <div style={{
                        background: "#AFAFAF",

                        height: 1
                    }} />
                </Fragment>
            )}

            {(items?.length || !empty) ? (
                <DialogScrollArea style={{ gap: 10 }} hideInactive>
                    {items?.map((item) => (
                        <div key={item.id} style={{
                            display: "flex",
                            flexDirection: "row",
                            gap: 5,
                            padding: 4,
                            background: (item.id === _activeId || (Array.isArray(activeId) ? (activeId.includes(item.id)) : (activeId === item.id))) ? ("#B8E2FC") : ("transparent"),
                            cursor: "pointer"
                        }} onClick={() => {
                            if (!item.onClick && activeId === undefined) {
                                setActiveId(item.id);
                            }
                            else {
                                item.onClick?.();
                            }
                        }}>
                            {(item.preview) && (
                                <div>
                                    {item.preview}
                                </div>
                            )}

                            <div style={{
                                flex: 1,
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 5,
                            }}>
                                {item.values.map((value, index) => (
                                    <div key={index?.toString()} style={{
                                        flex: flex?.[index] ?? 1,
                                    }}>
                                        <div style={{
                                            color: "#000",
                                            fontSize: 12
                                        }}>
                                            {(value?.toString().length) ? (value) : (<i>{getTranslation("empty")}</i>)}
                                        </div>
                                    </div>
                                ))}

                            </div>

                            {(Boolean(tools) || Boolean(items?.some((item) => item.tools))) && (
                                <div style={{
                                    flex: "0 0 40px",
                                    minWidth: 40,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "flex-end",
                                    gap: 5
                                }}>
                                    {item.tools}
                                </div>
                            )}
                        </div>
                    ))}
                </DialogScrollArea>
            ) : (
                <FlexLayout flex={1} justify="center" align="center">
                    {empty}
                </FlexLayout>
            )}
        </div>
    );
}
