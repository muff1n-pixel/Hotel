import type { FigureConfigurationData } from "@pixel63/events";
import { useDialogs } from "@UserInterface/Hooks/useDialogs";
import FigureImage from "@UserInterface/Common/Figure/FigureImage";
import FlexLayout from "@UserInterface/Common/Layouts/FlexLayout";
import WiredButton from "@UserInterface/Common/Dialog/Layouts/Wired/WiredButton";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredFigureConfigurationSectionProps = { options?: object; };

export default function WiredFigureConfigurationSection({ options }: WiredFigureConfigurationSectionProps) {
    const { customData, updateCommonData } = useWiredConfigurationDialog();
    const figureConfiguration = customData.common?.figureConfiguration;
    const setFigureConfiguration = (value: FigureConfigurationData) => updateCommonData("figureConfiguration", () => value);
    const dialogs = useDialogs();

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <FlexLayout align="center" justify="center">
                    <FigureImage figureConfiguration={figureConfiguration} direction={3}/>
                </FlexLayout>
                <WiredButton onClick={() => {
                    dialogs.openUniqueDialog("wardrobe-common", {
                        figureConfiguration,
                        onApply: (value: FigureConfigurationData) => setFigureConfiguration(value)
                    });
                }}>
                    Open Bot Wardrobe
                </WiredButton>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
