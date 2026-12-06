import { RoomFurnitureLogicDialogProps } from "../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "./WiredConfigurationDialog";

export default function WiredCommonDelayDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{ delay: {} }}/>
    );
}
