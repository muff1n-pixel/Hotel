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
import { ActiveHotelReceptionLayoutData, GetActiveHotelReceptionLayoutData, GetUserData, HotelReceptionLayoutData } from "@pixel63/events";
import Tooltip from "@UserInterface/Common/Tooltip/Tooltip";
import FlowInstance from "@UserInterface/Components/Flow/FlowInstance";

export default function InterfaceInstance() {
    const room = useRoomInstance();
    const user = useUser();
    
    const ready = useRef<boolean>(false);
    const [receptionLayout, setReceptionLayout] = useState<HotelReceptionLayoutData>();
    const [receptionLayoutLoaded, setReceptionLayoutLoaded] = useState(false);

    useEffect(() => {
        const layoutListener = webSocketClient.addProtobuffListener(ActiveHotelReceptionLayoutData, {
            async handle(payload: ActiveHotelReceptionLayoutData) {
                setReceptionLayout(payload.layout);
                setReceptionLayoutLoaded(true);
            }
        });

        if(!ready.current) {
            webSocketClient.sendProtobuff(GetUserData, GetUserData.create({}));

            ready.current = true;
        }

        webSocketClient.sendProtobuff(GetActiveHotelReceptionLayoutData, GetActiveHotelReceptionLayoutData.create({}));

        return () => {
            webSocketClient.removeProtobuffListener(ActiveHotelReceptionLayoutData, layoutListener);
        };
    }, []);

    if(!user || !receptionLayoutLoaded) {
        return null;
    }

    return (
        <AppContext value={null}>
            {(!room) && (
                <Reception layout={receptionLayout}/>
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