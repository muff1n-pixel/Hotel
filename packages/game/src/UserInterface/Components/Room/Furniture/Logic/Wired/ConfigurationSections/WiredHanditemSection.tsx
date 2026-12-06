import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredSection from "@UserInterface/Common/Dialog/Layouts/Wired/WiredSection";
import WiredSelection from "@UserInterface/Common/Dialog/Layouts/Wired/Selection/WiredSelection";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredHanditemSectionProps = { options?: object; };

export default function WiredHanditemSection({ options }: WiredHanditemSectionProps) {
    const { customData, getTranslation, getCarryItemTranslation, updateCommonData } = useWiredConfigurationDialog();
    const handitem = customData.common?.handitem?.handitem ?? 0;
    const setHanditem = (value: number) => updateCommonData("handitem", (current) => ({ ...current, handitem: value }));

    if(!options) return null;

    return (
        <>
            <WiredSection>
                <b>{getTranslation("creator.hand_item")}</b>
                <WiredSelection value={handitem} onChange={setHanditem} items={[0, 2, 5, 7, 8, 9, 10, 27].map((value) => ({
                    value,
                    label: getCarryItemTranslation(`handitem_${value}`)
                }))}/>
            </WiredSection>
            <WiredDivider/>
        </>
    );
}
