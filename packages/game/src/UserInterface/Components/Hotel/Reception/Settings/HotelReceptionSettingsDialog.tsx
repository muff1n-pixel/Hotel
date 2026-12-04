import Dialog from "../../../../Common/Dialog/Dialog";
import { useTranslation } from "react-i18next";
import DialogTabs from "@UserInterface/Common/Dialog/Components/Tabs/DialogTabs";
import HotelReceptionLayoutsTab from "./Tabs/HotelReceptionLayoutsTab";
import HotelReceptionPromotionsTab from "./Tabs/HotelReceptionPromotionsTab";

export type HotelReceptionSettingsDialogProps = {
    hidden?: boolean;
    onClose: () => void;
}

export default function HotelReceptionSettingsDialog({ hidden, onClose }: HotelReceptionSettingsDialogProps) {
    const [getTranslation] = useTranslation("administration");

    return (
        <Dialog title={getTranslation("reception.settings.title")} editMode hidden={hidden} onClose={onClose} width={520} height={480} initialPosition="center">
            <DialogTabs
                withoutHeader
                tabs={[
                    {
                        icon: "Layouts",
                        element: (<HotelReceptionLayoutsTab onClose={onClose}/>)
                    },
                    {
                        icon: "Promotions",
                        element: (<HotelReceptionPromotionsTab onClose={onClose}/>)
                    }
                ]}/>
        </Dialog>
    );
}
