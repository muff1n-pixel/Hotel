import WiredCheckbox from "@UserInterface/Common/Dialog/Layouts/Wired/WiredCheckbox";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredDirectionSectionProps = { options?: object; };

export default function WiredDirectionSection({ options }: WiredDirectionSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const startDirection = customData.common?.direction?.startDirection ?? 0;
    const blockedDirectionAction = customData.common?.direction?.blockedDirectionAction ?? "wait";
    const blockCollidingWithUsers = customData.common?.direction?.blockCollidingWithUsers ?? true;
    const setStartDirection = (value: number) => updateCommonData("direction", (current) => ({ ...current, startDirection: value }));
    const setBlockedDirectionAction = (value: string) => updateCommonData("direction", (current) => ({ ...current, blockedDirectionAction: value }));
    const setBlockCollidingWithUsers = (value: boolean) => updateCommonData("direction", (current) => ({ ...current, blockCollidingWithUsers: value }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.start_direction")}</b>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 5 }}>
                    <WiredRadio value={startDirection} onChange={setStartDirection} items={Array(8).fill(null).map((_, index) => ({
                        value: index,
                        label: (<div className={`sprite_dialog_wired_directions_move_${index}`}/>)
                    }))}/>
                </div>
            </WiredSection>
            <WiredDivider/>
            <WiredSection>
                <b>{getTranslation("creator.when_move_blocked")}</b>
                <WiredRadio value={blockedDirectionAction} onChange={setBlockedDirectionAction} items={[
                    { value: "wait", label: getTranslation("creator.wait") },
                    { value: "right_45_degrees", label: getTranslation("creator.turn_right_45") },
                    { value: "right_90_degrees", label: getTranslation("creator.turn_right_90") },
                    { value: "left_45_degrees", label: getTranslation("creator.turn_left_45") },
                    { value: "left_90_degrees", label: getTranslation("creator.turn_left_90") },
                    { value: "back", label: getTranslation("creator.turn_back") },
                    { value: "random", label: getTranslation("creator.turn_random") }
                ]}/>
            </WiredSection>
            <WiredDivider/>
            <WiredSection>
                <b>{getTranslation("creator.when_colliding_with_user")}</b>
                <WiredCheckbox value={blockCollidingWithUsers} onChange={setBlockCollidingWithUsers} label={getTranslation("creator.block_furni_movements")}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
