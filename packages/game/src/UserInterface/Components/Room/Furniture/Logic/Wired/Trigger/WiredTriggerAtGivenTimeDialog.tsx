import { RoomFurnitureLogicDialogProps } from "../../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "../WiredConfigurationDialog";

export default function WiredTriggerAtGivenTimeDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {

    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{
            time: {
                atSeconds: {
                    minimum: 1,
                    maximum: 600,
                }
            }
        }}/>
    );
}
