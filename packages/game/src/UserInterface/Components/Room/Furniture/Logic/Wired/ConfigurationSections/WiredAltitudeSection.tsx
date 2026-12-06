import FlexLayout from "@UserInterface/Common/Layouts/FlexLayout";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredInput from "@UserInterface/Common/Dialog/Layouts/Wired/WiredInput";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSlider from "@UserInterface/Common/Dialog/Layouts/Wired/Slider/WiredSlider";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredAltitudeSectionProps = { options?: object; };

export default function WiredAltitudeSection({ options }: WiredAltitudeSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const altitudeAction = customData.common?.altitude?.action ?? "increase";
    const altitudeDepth = customData.common?.altitude?.depth ?? 0;
    const setAltitudeAction = (value: string) => updateCommonData("altitude", (current) => ({ ...current, action: value }));
    const setAltitudeDepth = (value: number) => updateCommonData("altitude", (current) => ({ ...current, depth: value }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.select_option")}</b>
                <WiredRadio value={altitudeAction} onChange={setAltitudeAction} items={[
                    { value: "increase", label: getTranslation("creator.increase") },
                    { value: "decrease", label: getTranslation("creator.decrease") },
                    { value: "value", label: getTranslation("creator.set_value") }
                ]}/>
            </WiredSection>
            <WiredDivider/>
            <WiredSection>
                <FlexLayout direction="row" align="center">
                    <b>{getTranslation("creator.select_altitude")}</b>
                    <WiredInput value={altitudeDepth.toString()} onChange={(value) => setAltitudeDepth(parseFloat(value))} style={{ width: 40 }}/>
                </FlexLayout>
                <WiredSlider value={altitudeDepth} onChange={setAltitudeDepth} min={0} max={80} step={0.1}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
