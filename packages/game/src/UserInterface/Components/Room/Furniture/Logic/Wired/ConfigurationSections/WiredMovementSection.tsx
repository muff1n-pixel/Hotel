import FlexLayout from "@UserInterface/Common/Layouts/FlexLayout";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredMovementSectionProps = { options?: { furniture?: boolean; user?: boolean; }; };

export default function WiredMovementSection({ options }: WiredMovementSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const movement = customData.common?.movement?.movement ?? "none";
    const rotation = customData.common?.movement?.rotation ?? "none";
    const setMovement = (value: string) => updateCommonData("movement", (current) => ({
        ...current,
        movement: value
    }));
    const setRotation = (value: string) => updateCommonData("movement", (current) => ({
        ...current,
        rotation: value
    }));
    const movementOptions = options;

    if(!movementOptions) return null;

    return (
        <>
            {(movementOptions.furniture) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.move_furni")}</b>
                        <WiredRadio value={movement} onChange={setMovement} items={[
                            { value: "none", label: getTranslation("creator.no_movement") }
                        ]}/>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 5 }}>
                            <WiredRadio value={movement} onChange={setMovement} items={Array(8).fill(null).map((_, index) => ({
                                value: index.toString(),
                                label: (<div className={`sprite_dialog_wired_directions_move_${index}`}/>)
                            })).concat([
                                { value: "diagonal", label: (<div className="sprite_dialog_wired_directions_move_diag"/>) },
                                { value: "vertical", label: (<div className="sprite_dialog_wired_directions_move_vrt"/>) },
                                { value: "random", label: (<div className="sprite_dialog_wired_directions_move_rnd"/>) }
                            ])}/>
                        </div>
                    </WiredSection>
                    <WiredDivider/>
                    <WiredSection>
                        <b>{getTranslation("creator.rotate_furni")}</b>
                        <WiredRadio value={rotation} onChange={setRotation} items={[
                            { value: "none", label: getTranslation("creator.no_rotation") },
                            { value: "clockwise", label: (<FlexLayout direction="row"><div className="sprite_dialog_wired_rotations_rotate_cw"/> {getTranslation("creator.rotate_clockwise")}</FlexLayout>) },
                            { value: "counter-clockwise", label: (<FlexLayout direction="row"><div className="sprite_dialog_wired_rotations_rotate_ccw"/> {getTranslation("creator.rotate_counter_clockwise")}</FlexLayout>) },
                            { value: "random", label: getTranslation("creator.random_direction") }
                        ]}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}

            {(movementOptions.user) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.move_user")}</b>
                        <WiredRadio value={movement} onChange={setMovement} items={[
                            { value: "none", label: getTranslation("creator.no_movement") },
                            ...Array(8).fill(null).map((_, index) => ({
                                value: index.toString(),
                                label: (<div className={`sprite_dialog_wired_directions_move_${index}`}/>)
                            }))
                        ]}/>
                    </WiredSection>
                    <WiredDivider/>
                    <WiredSection>
                        <b>{getTranslation("creator.rotate_user")}</b>
                        <WiredRadio value={rotation} onChange={setRotation} items={[
                            { value: "none", label: getTranslation("creator.no_rotation") },
                            ...Array(8).fill(null).map((_, index) => ({
                                value: index.toString(),
                                label: (<div className={`sprite_dialog_wired_rotations_rotate_${index}`}/>)
                            }))
                        ]}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
        </>
    );
}
