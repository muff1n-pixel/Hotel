import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredInput from "@UserInterface/Common/Dialog/Layouts/Wired/WiredInput";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredUserSpecifierSectionProps = { options?: object; };

export default function WiredUserSpecifierSection({ options }: WiredUserSpecifierSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const userSpecifierMatch = customData.common?.userSpecifier?.match ?? "all";
    const userSpecifierMatchUser = customData.common?.userSpecifier?.matchUser ?? "";
    const setUserSpecifierMatch = (value: string) => updateCommonData("userSpecifier", (current) => ({
        ...current,
        match: value
    }));
    const setUserSpecifierMatchUser = (value: string) => updateCommonData("userSpecifier", (current) => ({
        ...current,
        matchUser: value
    }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.select_triggering_user")}</b>
                <WiredRadio value={userSpecifierMatch} onChange={setUserSpecifierMatch} items={[
                    { label: getTranslation("creator.any_user"), value: "all" },
                    { label: getTranslation("creator.specific_user"), value: "user" }
                ]}/>
                <WiredInput placeholder={getTranslation("creator.enter_user_name")} readonly={userSpecifierMatch !== "user"} value={(userSpecifierMatch === "user")?(userSpecifierMatchUser):("")} onChange={setUserSpecifierMatchUser}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
