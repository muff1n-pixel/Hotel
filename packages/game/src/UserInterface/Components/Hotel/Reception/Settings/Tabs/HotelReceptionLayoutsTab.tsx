import { webSocketClient } from "@Game/index";
import { GetHotelReceptionLayoutsData, HotelReceptionLayoutData, HotelReceptionLayoutsData, SetHotelReceptionLayoutActiveData } from "@pixel63/events";
import Browser from "@UserInterface/Common/Browser/Browser";
import DialogTable from "@UserInterface/Common/Dialog/Components/Table/DialogTable";
import DialogButton from "@UserInterface/Common/Dialog/Components/Button/DialogButton";
import Input from "@UserInterface/Common/Form/Components/Input";
import FlexLayout from "@UserInterface/Common/Layouts/FlexLayout";
import HotelReceptionLayoutPreview from "../HotelReceptionLayoutPreview";
import { useDialogs } from "@UserInterface/Hooks/useDialogs";
import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export type HotelReceptionLayoutsTabProps = {
    onClose: () => void;
}

export default function HotelReceptionLayoutsTab({ onClose }: HotelReceptionLayoutsTabProps) {
    const dialogs = useDialogs();
    const [getTranslation] = useTranslation("browsers");

    const [count, setCount] = useState<number>(0);
    const [page, setPage] = useState<number>(0);
        
    const [items, setItems] = useState<HotelReceptionLayoutData[]>([]);
    const [activeItems, setActiveItems] = useState<HotelReceptionLayoutData[]>([]);
    const [currentLayout, setCurrentLayout] = useState<HotelReceptionLayoutData>();

    const [searchName, setSearchName] = useState("");

    useEffect(() => {
        setPage(0);
    }, [searchName]);

    useEffect(() => {
        const listener = webSocketClient.addProtobuffListener(HotelReceptionLayoutsData, {
            async handle(payload: HotelReceptionLayoutsData) {
                setItems(payload.layouts);
                setCount(payload.count);
                setCurrentLayout(payload.activeLayout);
            },
        });

        webSocketClient.sendProtobuff(GetHotelReceptionLayoutsData, GetHotelReceptionLayoutsData.create({
            offset: page * 20,

            searchName,
        }));

        return () => {
            webSocketClient.removeProtobuffListener(HotelReceptionLayoutsData, listener);
        };
    }, [ page, searchName ]);

    return (
        <div style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            gap: 8
        }}>
            {currentLayout && (
                <div style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10
                }}>
                    <HotelReceptionLayoutPreview layout={currentLayout} width={80}/>

                    <div style={{
                        flex: 1,
                        minWidth: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: 4,
                        color: "#000000",
                        fontSize: 12
                    }}>
                        <b>{getTranslation("reception.layouts.current_layout")}</b>

                        <div style={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap"
                        }} title={currentLayout.name}>
                            {currentLayout.name}
                        </div>
                    </div>

                    <div className="sprite_room_user_motto_pen" style={{
                        cursor: "pointer"
                    }} onClick={() => {
                        onClose();
                        dialogs.addUniqueDialog("edit-hotel-reception-layout", { ...currentLayout })}
                    }/>
                </div>
            )}

            <Browser
                activeId={activeItems[0]?.id ?? null}

                count={count}
                page={page}

                table={{
                    flex: [1, 1, 1],
                    columns: ["preview", "name", "active"].map((key) => getTranslation(`reception.layouts.columns.${key}`)),
                    items: items.map((item) => {
                        return {
                            id: item.id,
                            values: [
                                <HotelReceptionLayoutPreview layout={item} width={80}/>,
                                item.name,
                                (item.active === true)?("Yes"):("No")
                            ],
                            tools: (
                                <Fragment>
                                    <div className="sprite_room_user_motto_pen" style={{
                                        cursor: "pointer"
                                    }} onClick={() => {
                                        onClose();
                                        dialogs.addUniqueDialog("edit-hotel-reception-layout", { ...item })}
                                    }/>
                                    
                                    <div className="sprite_add" style={{
                                        cursor: "pointer"
                                    }} onClick={() => {
                                        onClose();
                                        dialogs.addUniqueDialog("edit-hotel-reception-layout", { ...item, id: undefined })}
                                    }/>
                                </Fragment>
                            ),
                            onClick: () => {
                                setActiveItems((activeItems.includes(item)?([]):([item])));
                            }
                        };
                    }),
                    tools: (
                        <div className="sprite_add" style={{
                            cursor: "pointer"
                        }} onClick={() => {
                            onClose();
                            dialogs.addUniqueDialog("edit-hotel-reception-layout");
                        }}/>
                    )
                }}

                onSelect={(ids) => {
                    const id = Array.isArray(ids) ? ids[0] : ids;

                    if(!id) {
                        return;
                    }

                    webSocketClient.sendProtobuff(SetHotelReceptionLayoutActiveData, SetHotelReceptionLayoutActiveData.create({
                        id,
                        offset: page * 20,
                        searchName
                    }));

                    setActiveItems([]);
                }}
                selectLabel={getTranslation("reception.layouts.set_active")}
                onPageChange={setPage}>
                <Input style={{ width: "100%" }} placeholder={getTranslation("reception.layouts.name")} value={searchName} onChange={setSearchName}/>
            </Browser>
        </div>
    );
}
