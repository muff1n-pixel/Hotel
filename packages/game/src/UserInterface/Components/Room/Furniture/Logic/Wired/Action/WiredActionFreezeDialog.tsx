import { RoomFurnitureLogicDialogProps } from "../../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "../WiredConfigurationDialog";

export default function WiredActionFreezeDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{ freeze: {}, delay: {} }}/>
    );
}
