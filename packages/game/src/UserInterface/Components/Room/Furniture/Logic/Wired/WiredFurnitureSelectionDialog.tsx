import { RoomFurnitureLogicDialogProps } from "../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "./WiredConfigurationDialog";

export default function WiredFurnitureSelectionDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{ furnitureSelection: {} }}/>
    );
}
