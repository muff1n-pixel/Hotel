import {
    GetHotelReceptionPromotionsData,
    HotelReceptionPromotionData,
    HotelReceptionPromotionsData
} from "@pixel63/events";
import { webSocketClient } from "@Game/index";
import Browser from "@UserInterface/Common/Browser/Browser";
import Input from "@UserInterface/Common/Form/Components/Input";
import { useDialogs } from "@UserInterface/Hooks/useDialogs";
import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export type HotelReceptionPromotionsTabProps = {
    onClose: () => void;
}

export default function HotelReceptionPromotionsTab({ onClose }: HotelReceptionPromotionsTabProps) {
    const dialogs = useDialogs();
    const [getTranslation] = useTranslation("browsers");
    const [count, setCount] = useState(0);
    const [page, setPage] = useState(0);
    const [items, setItems] = useState<HotelReceptionPromotionData[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchTitle, setSearchTitle] = useState("");

    useEffect(() => {
        setPage(0);
    }, [searchTitle]);

    useEffect(() => {
        const listener = webSocketClient.addProtobuffListener(HotelReceptionPromotionsData, {
            async handle(payload: HotelReceptionPromotionsData) {
                setItems(payload.promotions);
                setCount(payload.count);
                setSelectedId(null);
            }
        });

        webSocketClient.sendProtobuff(GetHotelReceptionPromotionsData, GetHotelReceptionPromotionsData.create({
            offset: page * 20,
            searchTitle
        }));

        return () => {
            webSocketClient.removeProtobuffListener(HotelReceptionPromotionsData, listener);
        };
    }, [page, searchTitle]);

    return (
        <Browser
            activeId={selectedId}
            count={count}
            page={page}
            table={{
                flex: [2, 1],
                columns: [
                    getTranslation("reception.promotions.columns.title"),
                    getTranslation("reception.promotions.columns.active")
                ],
                empty: getTranslation("reception.promotions.empty"),
                items: items.map((item) => ({
                    id: item.id,
                    preview: (
                        <div style={{
                            width: 52,
                            height: 52,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            overflow: "hidden",
                        }}>
                            {(item.image) && (
                                <img
                                    src={`/assets/reception/promos/${encodeURIComponent(item.image)}`}
                                    alt={item.title}
                                    loading="lazy"
                                    style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}/>
                            )}
                        </div>
                    ),
                    values: [
                        item.title,
                        item.active
                            ? getTranslation("reception.promotions.active")
                            : getTranslation("reception.promotions.inactive")
                    ],
                    tools: (
                        <div className="sprite_room_user_motto_pen" style={{
                            cursor: "pointer"
                        }} onClick={() => {
                            onClose();
                            dialogs.addUniqueDialog("edit-hotel-reception-promotion", item);
                        }}/>
                    ),
                    onClick: () => setSelectedId(item.id)
                }))
            }}
            onPageChange={setPage}>
            <Fragment>
                <Input
                    style={{ width: "100%" }}
                    placeholder={getTranslation("reception.promotions.search")}
                    value={searchTitle}
                    onChange={setSearchTitle}/>
                <div className="sprite_add" style={{
                    cursor: "pointer"
                }} onClick={() => {
                    onClose();
                    dialogs.addUniqueDialog("edit-hotel-reception-promotion");
                }}/>
            </Fragment>
        </Browser>
    );
}
