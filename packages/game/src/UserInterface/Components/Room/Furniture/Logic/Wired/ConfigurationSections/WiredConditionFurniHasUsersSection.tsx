import { UserFurnitureCustomData } from "@pixel63/events";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredConditionFurniHasUsersSectionProps = { options?: object; };

export default function WiredConditionFurniHasUsersSection({ options }: WiredConditionFurniHasUsersSectionProps) {
    const { customData, getTranslation, updateCustomData } = useWiredConfigurationDialog();
    const conditionRequireAllFurni = customData.wiredConditionFurniHasUsers?.requireAllFurni ?? false;
    const setConditionRequireAllFurni = (value: boolean) => updateCustomData((current) => UserFurnitureCustomData.create({
        ...current,
        wiredConditionFurniHasUsers: {
            ...current.wiredConditionFurniHasUsers,
            requireAllFurni: value
        }
    }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.allow_trigger_if")}</b>
                <WiredRadio value={conditionRequireAllFurni} onChange={setConditionRequireAllFurni} items={[
                    { value: false, label: getTranslation("creator.if_one_has_avatar") },
                    { value: true, label: getTranslation("creator.if_all_have_avatars") }
                ]}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
