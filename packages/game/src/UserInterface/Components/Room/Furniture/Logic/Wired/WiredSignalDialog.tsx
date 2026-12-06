import { RoomFurnitureLogicDialogProps } from "../RoomFurnitureLogicDialog";
import WiredConfigurationDialog from "./WiredConfigurationDialog";

export default function WiredSignalDialog({ data, onClose }: RoomFurnitureLogicDialogProps) {
    return (
        <WiredConfigurationDialog data={data} onClose={onClose} options={{ furnitureSelection: { restrictedToFurnitureTypes: ["wf_antenna1", "wf_antenna2"] } }}/>
    );
}
