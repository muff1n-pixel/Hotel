import { RoomFurnitureLogicDialogProps } from "../../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "../WiredConfigurationDialog";

export default function WiredTriggerClockCounterDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{
            clock: {},
            furnitureSelection: {
                maxFurniture: 20
            }
        }}/>
    );
}
