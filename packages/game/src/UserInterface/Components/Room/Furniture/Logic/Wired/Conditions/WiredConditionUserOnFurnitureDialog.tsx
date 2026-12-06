import { RoomFurnitureLogicDialogProps } from "../../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "../WiredConfigurationDialog";

export default function WiredConditionUserOnFurnitureDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{ furnitureSelection: { source: false } }}/>
    );
}
