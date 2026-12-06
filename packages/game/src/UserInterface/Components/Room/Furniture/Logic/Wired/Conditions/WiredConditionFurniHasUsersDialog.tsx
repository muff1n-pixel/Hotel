import { RoomFurnitureLogicDialogProps } from "../../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "../WiredConfigurationDialog";

export default function WiredConditionFurniHasUsersDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{
            furnitureInside: {
                type: 'avatar'
            },
            furnitureSelection: { source: false }
        }}/>
    );
}
