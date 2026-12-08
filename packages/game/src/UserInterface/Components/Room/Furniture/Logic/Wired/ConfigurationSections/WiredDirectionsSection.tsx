import WiredCheckbox from "@UserInterface/Common/Dialog/Layouts/Wired/WiredCheckbox";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredDirectionsSectionProps = { options?: object; };

export default function WiredDirectionsSection({ options }: WiredDirectionsSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const directions = customData.common?.directions?.directions ?? [];
    const setDirections = (value: number[]) => updateCommonData("directions", (current) => ({ ...current, directions: value }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.directions")}</b>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 5 }}>
                    {Array(8).fill(null).map((_, index) => (
                        <WiredCheckbox value={directions.includes(index)} onChange={(value) => {
                            if(value) {
                                setDirections([...directions.filter((direction) => direction !== index), index]);
                            }
                            else {
                                setDirections(directions.filter((direction) => direction !== index));
                            }
                        }}
                        label={(<div className={`sprite_dialog_wired_directions_move_${index}`}/>)}/>
                    ))}
                </div>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
