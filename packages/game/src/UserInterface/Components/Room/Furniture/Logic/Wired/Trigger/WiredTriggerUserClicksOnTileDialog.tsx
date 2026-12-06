import { RoomFurnitureLogicDialogProps } from "../../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "../WiredConfigurationDialog";

export default function WiredTriggerUserClicksOnTileDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{ furnitureSelection: { restrictedToFurnitureTypes: ["room_invisible_click_tile"] } }}/>
    );
}
