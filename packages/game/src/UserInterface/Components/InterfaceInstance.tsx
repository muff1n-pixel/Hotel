import { useEffect, useRef, useState } from "react";
import { AppContext } from "../Contexts/AppContext";
import Toolbar from "./Toolbar/Toolbar";
import RoomInterface from "./Room/RoomInterface";
import DialogInstances from "../Common/Dialog/DialogInstances";
import { clientInstance, webSocketClient } from "../..";
import Reception from "./Reception/Reception";
import { useRoomInstance } from "../Hooks/useRoomInstance";
import { useUser } from "../Hooks/useUser";
import DebugInformationPanel from "./Debug/DebugInformationPanel";
import FlyingFurnitureInstances from "./Inventory/FlyingFurniture/FlyingFurnitureInstances";
import {
    GetHotelReceptionData,
    HotelReceptionData,
    GetUserData,
} from "@pixel63/events";
import Tooltip from "@UserInterface/Common/Tooltip/Tooltip";
import FlowInstance from "@UserInterface/Components/Flow/FlowInstance";

export default function InterfaceInstance() {
    const room = useRoomInstance();
    const user = useUser();
    
    const ready = useRef<boolean>(false);

    const [receptionData, setReceptionData] = useState<HotelReceptionData>();

    useEffect(() => {
        const receptionListener = webSocketClient.addProtobuffListener(HotelReceptionData, {
            async handle(payload: HotelReceptionData) {
                setReceptionData(payload);
            }
        });

        if(!ready.current) {
            webSocketClient.sendProtobuff(GetUserData, GetUserData.create({}));

            ready.current = true;
        }

        webSocketClient.sendProtobuff(GetHotelReceptionData, GetHotelReceptionData.create({}));

        return () => {
            webSocketClient.removeProtobuffListener(HotelReceptionData, receptionListener);
        };
    }, []);

    if(!user || !receptionData) {
        return null;
    }

    return (
        <AppContext value={null}>
            {(!room) && (
                <Reception data={receptionData}/>
            )}

            <RoomInterface/>

            <DebugInformationPanel/>

            <DialogInstances/>

            <Toolbar/>

            <FlowInstance/>

            <FlyingFurnitureInstances/>

            <Tooltip hideTooltips={clientInstance.settings.value?.hideTooltips}/>
        </AppContext>
    );
}