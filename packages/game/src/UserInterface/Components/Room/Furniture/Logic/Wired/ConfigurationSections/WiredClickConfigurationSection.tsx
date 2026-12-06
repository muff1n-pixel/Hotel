import { RoomClickFurnitureConfiguration, RoomClickUserConfiguration } from "@pixel63/events/build/Client/Room/Configuration/RoomClickConfigurationData";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSelection from "@UserInterface/Common/Dialog/Layouts/Wired/Selection/WiredSelection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredClickConfigurationSectionProps = { options?: object; };

export default function WiredClickConfigurationSection({ options }: WiredClickConfigurationSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const userBehaviour = customData.common?.clickConfiguration?.userBehaviour ?? RoomClickUserConfiguration.DEFAULT_USER_CLICK_BEHAVIOUR;
    const furnitureBehaviour = customData.common?.clickConfiguration?.furnitureBehaviour ?? RoomClickFurnitureConfiguration.DEFAULT_FURNITURE_CLICK_BEHAVIOUR;
    const setUserBehaviour = (value: number) => updateCommonData("clickConfiguration", (current) => ({ ...current, userBehaviour: value }));
    const setFurnitureBehaviour = (value: number) => updateCommonData("clickConfiguration", (current) => ({ ...current, furnitureBehaviour: value }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.when_clicking_user")}</b>
                <WiredSelection value={userBehaviour} onChange={setUserBehaviour} items={[
                    { value: RoomClickUserConfiguration.DEFAULT_USER_CLICK_BEHAVIOUR, label: getTranslation("creator.default") },
                    { value: RoomClickUserConfiguration.CLICKABLE_USER_BEHAVIOUR, label: getTranslation("creator.click_user_walk_behind") },
                    { value: RoomClickUserConfiguration.UNCLICKABLE_USER_BEHAVIOUR, label: getTranslation("creator.click_through_user") }
                ]}/>
            </WiredSection>
            <WiredDivider/>
            <WiredSection>
                <b>{getTranslation("creator.when_clicking_furni")}</b>
                <WiredSelection value={furnitureBehaviour} onChange={setFurnitureBehaviour} items={[
                    { value: RoomClickFurnitureConfiguration.DEFAULT_FURNITURE_CLICK_BEHAVIOUR, label: getTranslation("creator.default") },
                    { value: RoomClickFurnitureConfiguration.UNCLICKABLE_FURNITURE_CLICK_BEHAVIOUR, label: getTranslation("creator.click_through_furni") }
                ]}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
