import { useCallback, useState } from "react";
import WiredButton from "@UserInterface/Common/Dialog/Layouts/Wired/WiredButton";
import WiredDivider from "@UserInterface/Common/Dialog/Layouts/Wired/WiredDivider";
import WiredFurniturePicker from "@UserInterface/Common/Dialog/Layouts/Wired/WiredFurniturePicker";
import WiredFurnitureSource from "@UserInterface/Common/Dialog/Layouts/Wired/WiredFurnitureSource";
import { useWiredConfigurationDialog } from "../WiredConfigurationDialogContext";

export type WiredFurnitureSelectionSectionProps = { options?: { maxFurniture?: number; source?: boolean; targetFurniture?: boolean; restrictedToFurnitureTypes?: string[]; }; };

export default function WiredFurnitureSelectionSection({ options }: WiredFurnitureSelectionSectionProps) {
    const { customData, getTranslation, updateCommonData } = useWiredConfigurationDialog();
    const furnitureSelection = customData.common?.furnitureSelection;
    const [currentFurniPicker, setCurrentFurniPicker] = useState<"primary" | "secondary">("primary");
    const selectionFurnitureIds = furnitureSelection?.furnitureIds ?? [];
    const selectionTargetFurnitureIds = furnitureSelection?.targetFurnitureIds ?? [];
    const selectionFurnitureSource = furnitureSelection?.furnitureSource ?? "list";
    const setSelectionFurnitureIds = useCallback((value: string[]) => updateCommonData("furnitureSelection", (current) => ({
        ...current,
        furnitureIds: value
    })), [updateCommonData]);
    const setSelectionTargetFurnitureIds = useCallback((value: string[]) => updateCommonData("furnitureSelection", (current) => ({
        ...current,
        targetFurnitureIds: value
    })), [updateCommonData]);
    const setSelectionFurnitureSource = (value: string) => updateCommonData("furnitureSelection", (current) => ({
        ...current,
        furnitureSource: value
    }));
    const selectionOptions = options;

    if(!selectionOptions) return null;

    const maxFurniture = selectionOptions.maxFurniture ?? 20;

    return (
        <>
            <WiredFurniturePicker
                label={selectionOptions.targetFurniture ? getTranslation("creator.moving_furni") : undefined}
                enabled={currentFurniPicker === "primary"}
                value={selectionFurnitureIds}
                onChange={setSelectionFurnitureIds}
                maxFurniture={maxFurniture}
                restrictedToFurnitureTypes={selectionOptions.restrictedToFurnitureTypes}
                grayscale={selectionOptions.targetFurniture ? { background: "#FFFFFF", foreground: "#82A7F6", alpha: 0.8 } : undefined}
                style={selectionOptions.targetFurniture ? { backgroundColor: "#82A7F622", marginTop: -5, marginBottom: -5, paddingTop: 10, paddingBottom: 10 } : undefined}
            >
                {(selectionOptions.targetFurniture) && (
                    <WiredButton onClick={() => setCurrentFurniPicker("primary")} style={{ marginTop: "0.5em", padding: "0.15em" }}>
                        {getTranslation(currentFurniPicker === "primary" ? "creator.currently_selecting_moving_furni" : "creator.select_moving_furni")}
                    </WiredButton>
                )}
            </WiredFurniturePicker>
            <WiredDivider/>
            {(selectionOptions.targetFurniture) && (
                <WiredFurniturePicker
                    label={getTranslation("creator.target_furni")}
                    enabled={currentFurniPicker === "secondary"}
                    value={selectionTargetFurnitureIds}
                    onChange={setSelectionTargetFurnitureIds}
                    maxFurniture={maxFurniture}
                    grayscale={{ background: "#FFFFFF", foreground: "#B4D19A", alpha: 0.8 }}
                    style={{ backgroundColor: "#B4D19A22", marginTop: -5, marginBottom: -5, paddingTop: 10, paddingBottom: 10 }}
                >
                    <WiredButton onClick={() => setCurrentFurniPicker("secondary")} style={{ marginTop: "0.5em", padding: "0.15em" }}>
                        {getTranslation(currentFurniPicker === "secondary" ? "creator.currently_selecting_target_furni" : "creator.select_target_furni")}
                    </WiredButton>
                </WiredFurniturePicker>
            )}
            {(selectionOptions.source !== false) && (
                <>
                    <WiredDivider/>
                    <WiredFurnitureSource value={selectionFurnitureSource} onChange={setSelectionFurnitureSource} furnitureIds={selectionFurnitureIds} maxFurniture={maxFurniture}/>
                    <WiredDivider/>
                </>
            )}
        </>
    );
}
