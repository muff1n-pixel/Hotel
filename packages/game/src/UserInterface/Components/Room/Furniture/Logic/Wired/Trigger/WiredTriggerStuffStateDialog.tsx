import { useTranslation } from "react-i18next";
import WiredDialog from "../../../../../../Common/Dialog/Layouts/Wired/WiredDialog";
import { RoomInstanceFurniture } from "@Client/Room/RoomInstance";
import { RoomFurnitureLogicDialogProps } from "../../RoomFurnitureLogicDialog";
import WiredFurniture from "../../../../../../Common/Dialog/Layouts/Wired/WiredFurniture";
import WiredDivider from "../../../../../../Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "../../../../../../Common/Dialog/Layouts/Wired/WiredSection";
import { useCallback, useState } from "react";
import WiredButton from "../../../../../../Common/Dialog/Layouts/Wired/WiredButton";
import { webSocketClient } from "../../../../../../..";
import WiredFurniturePicker from "../../../../../../Common/Dialog/Layouts/Wired/WiredFurniturePicker";
import WiredFurnitureSource from "../../../../../../Common/Dialog/Layouts/Wired/WiredFurnitureSource";
import WiredRadio from "../../../../../../Common/Dialog/Layouts/Wired/WiredRadio";
import { useRoomInstance } from "../../../../../../Hooks/useRoomInstance";
import { UpdateRoomFurnitureData } from "@pixel63/events";

export type WiredTriggerStuffStateDialog = {
    furniture: RoomInstanceFurniture;
    type: "wf_trg_says_something";
};

export default function WiredTriggerStuffStateDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    const [getTranslation] = useTranslation("wired");
    const room = useRoomInstance();

    const [trigger, setTrigger] = useState(data.data.data?.common?.triggerState?.trigger ?? "all");

    const [furnitureIds, setFurnitureIds] = useState(data.data.data?.common?.furnitureSelection?.furnitureIds ?? []);
    const [furnitureSource, setFurnitureSource] = useState(data.data.data?.common?.furnitureSelection?.furnitureSource ?? "list");

    const handleApply = useCallback(() => {
        if(!room) {
            return;
        }

        const furnitureTriggerStates = furnitureIds.map((furnitureId) => {
            const roomFurniture = room.getFurnitureById(furnitureId);

            return roomFurniture.furniture.animation;
        });

        room.websocket.sendProtobuff(UpdateRoomFurnitureData, UpdateRoomFurnitureData.create({
            id: data.data.id,

            data: {
                common: {
                    triggerState: {
                        trigger,
                        furnitureTriggerStates
                    },
                    furnitureSelection: {
                        furnitureIds,
                        furnitureSource
                    }
                }
            }
        }));

        onClose();
    }, [furnitureIds, furnitureSource, trigger, room, data, onClose]);

    return (
        <WiredDialog onClose={onClose}>
            <WiredFurniture furniture={data.furnitureData}/>

            <WiredDivider/>

            <WiredSection>
                <b>{getTranslation("creator.select_options")}</b>
                
                <WiredRadio value={trigger} onChange={setTrigger} items={[
                    {
                        value: "all",
                        label: getTranslation("creator.trigger_all_states")
                    },
                    {
                        value: "state",
                        label: getTranslation("creator.trigger_current_state")
                    }
                ]}/>
            </WiredSection>

            <WiredDivider/>

            <WiredFurniturePicker value={furnitureIds} onChange={setFurnitureIds} maxFurniture={20}/>

            <WiredDivider/>

            <WiredFurnitureSource value={furnitureSource} onChange={setFurnitureSource} furnitureIds={furnitureIds} maxFurniture={20}/>

            <WiredDivider/>

            <WiredSection style={{ flexDirection: "row" }}>
                <WiredButton onClick={handleApply}>{getTranslation("creator.apply")}</WiredButton>
                <WiredButton onClick={onClose}>{getTranslation("creator.cancel")}</WiredButton>
            </WiredSection>
        </WiredDialog>
    );
}
