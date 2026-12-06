import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredRadio from "@UserInterface/Common/Dialog/Layouts/Wired/WiredRadio";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSlider from "@UserInterface/Common/Dialog/Layouts/Wired/Slider/WiredSlider";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredClockSectionProps = { options?: { action?: boolean; minutes?: boolean; seconds?: boolean; }; };

export default function WiredClockSection({ options }: WiredClockSectionProps) {
    const { customData, getTranslation, furnitureType, updateCommonData } = useWiredConfigurationDialog();
    const clock = customData.common?.clock;
    const clockMinute = clock?.minute ?? 0;
    const clockSecond = clock?.second ?? 0;
    const clockAction = clock?.action ?? "increase";
    const clockMinutes = clock?.minutes ?? 0;
    const clockSeconds = clock?.seconds ?? 0;
    const setClockMinute = (value: number) => updateCommonData("clock", (current) => ({ ...current, minute: value }));
    const setClockSecond = (value: number) => updateCommonData("clock", (current) => ({ ...current, second: value }));
    const setClockAction = (value: string) => updateCommonData("clock", (current) => ({ ...current, action: value }));
    const setClockMinutes = (value: number) => updateCommonData("clock", (current) => ({ ...current, minutes: value }));
    const setClockSeconds = (value: number) => updateCommonData("clock", (current) => ({ ...current, seconds: value }));
    const clockOptions = options;

    if(!clockOptions) return null;

    return (
        <>
            {(!clockOptions.action && !clockOptions.minutes && !clockOptions.seconds) && (
                <>
                    <WiredSection>
                        <b>{clockMinute} {((clockMinute === 1)?("minute"):("minutes"))} elapsed</b>
                        <WiredSlider value={clockMinute} onChange={setClockMinute} min={0} max={59}/>
                    </WiredSection>
                    <WiredDivider/>
                    <WiredSection>
                        <b>{clockSecond} {((clockSecond === 1)?("second"):("seconds"))} elapsed</b>
                        <WiredSlider value={clockSecond} onChange={setClockSecond} min={0} max={59}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
            {(clockOptions.action) && (
                <>
                    <WiredSection>
                        <b>{getTranslation("creator.select_option")}</b>
                        <WiredRadio value={clockAction} onChange={setClockAction} items={[
                            ...(furnitureType === "wf_act_control_clock"
                                ? [
                                    { value: "start", label: getTranslation("creator.start") },
                                    { value: "stop", label: getTranslation("creator.stop") },
                                    { value: "reset", label: getTranslation("creator.reset") },
                                    { value: "pause", label: getTranslation("creator.pause") },
                                    { value: "resume", label: getTranslation("creator.resume") }
                                ]
                                : [
                                    { value: "increase", label: getTranslation("creator.increase") },
                                    { value: "decrease", label: getTranslation("creator.decrease") },
                                    { value: "value", label: getTranslation("creator.set_value") }
                                ])
                        ]}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
            {(clockOptions.minutes) && (
                <>
                    <WiredSection>
                        <b>{clockMinutes} {(clockMinutes === 1)?("minute"):("minutes")}</b>
                        <WiredSlider value={clockMinutes} onChange={setClockMinutes} min={0} max={60}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
            {(clockOptions.seconds) && (
                <>
                    <WiredSection>
                        <b>{clockSeconds} {(clockSeconds === 1)?("second"):("seconds")}</b>
                        <WiredSlider value={clockSeconds} onChange={setClockSeconds} min={0} max={60}/>
                    </WiredSection>
                    <WiredDivider/>
                </>
            )}
        </>
    );
}
