import { UserFurnitureCustomData } from "@pixel63/events";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredConditionFurnitureInsideSectionProps = {
    options?: {
        type: 'avatar' | 'furniture'
    };
};

export default function WiredConditionFurnitureInsideSection({ options }: WiredConditionFurnitureInsideSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const conditionRequireAllFurni = customData.common?.furnitureInside?.requireAllFurni ?? false;
    const setRequireAllFurni = (value: boolean) => updateCommonData("furnitureInside", (current) => ({ ...current, requireAllFurni: value }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.allow_trigger_if")}</b>
                <WiredRadio value={conditionRequireAllFurni} onChange={setRequireAllFurni} items={[
                    { value: false, label: getTranslation("creator.if_one_has_one", { type: getTranslation(options.type) }) },
                    { value: true, label: getTranslation("creator.if_all_have_many", { type: getTranslation(options.type + '_plural') }) }
                ]}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
