import WiredCheckbox from "@UserInterface/Common/Dialog/Layouts/Wired/WiredCheckbox";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSelection from "@UserInterface/Common/Dialog/Layouts/Wired/Selection/WiredSelection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredFreezeSectionProps = { options?: object; };

export default function WiredFreezeSection({ options }: WiredFreezeSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const freezeEffect = customData.common?.freeze?.effect ?? "frozen";
    const unfreezeWhenTeleporting = customData.common?.freeze?.unfreezeWhenTeleporting ?? true;
    const setFreezeEffect = (value: string) => updateCommonData("freeze", (current) => ({ ...current, effect: value }));
    const setUnfreezeWhenTeleporting = (value: boolean) => updateCommonData("freeze", (current) => ({ ...current, unfreezeWhenTeleporting: value }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.pick_an_effect")}</b>
                <WiredSelection value={freezeEffect} onChange={setFreezeEffect} items={[
                    { value: "frozen", label: getTranslation("creator.frozen") },
                    { value: "x_ray", label: getTranslation("creator.x_ray") },
                    { value: "easter_chick", label: getTranslation("creator.easter_chick") },
                    { value: "sand_trap", label: getTranslation("creator.sand_trap") }
                ]}/>
                <WiredCheckbox value={unfreezeWhenTeleporting} onChange={setUnfreezeWhenTeleporting} label={getTranslation("creator.unfreeze_when_teleporting")}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
