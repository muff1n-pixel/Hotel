import { createContext, useContext } from "react";
import type { TFunction } from "i18next";
import type { UserFurnitureCustomData } from "@pixel63/events";

export type WiredCommonData = NonNullable<UserFurnitureCustomData["common"]>;

export type WiredConfigurationDialogContextValue = {
    customData: UserFurnitureCustomData;
    updateCommonData: <K extends keyof WiredCommonData>(
        key: K,
        update: (current: WiredCommonData[K] | undefined) => Partial<WiredCommonData[K]>
    ) => void;
    updateCustomData: (update: (current: UserFurnitureCustomData) => UserFurnitureCustomData) => void;
    getTranslation: TFunction<"wired">;
    getCarryItemTranslation: TFunction<"carryitems">;
    furnitureType: string;
};

export const WiredConfigurationDialogContext = createContext<WiredConfigurationDialogContextValue | null>(null);

export function useWiredConfigurationDialog() {
    const context = useContext(WiredConfigurationDialogContext);

    if(!context) {
        throw new Error("WiredConfigurationDialogContext is not available");
    }

    return context;
}
