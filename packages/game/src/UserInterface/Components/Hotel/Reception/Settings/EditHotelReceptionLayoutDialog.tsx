import { GetHotelReceptionBackgroundImagesData, HotelReceptionBackgroundImagesData, HotelReceptionLayoutData, UpdateHotelReceptionLayoutData } from "@pixel63/events";
import { webSocketClient } from "@Game/index";
import Dialog from "@UserInterface/Common/Dialog/Dialog";
import DialogContent from "@UserInterface/Common/Dialog/Components/DialogContent";
import DialogButton from "@UserInterface/Common/Dialog/Components/Button/DialogButton";
import Input from "@UserInterface/Common/Form/Components/Input";
import HotelReceptionImagePicker from "./HotelReceptionImagePicker";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export type EditHotelReceptionLayoutDialogProps = {
    data?: Partial<HotelReceptionLayoutData>;
    hidden?: boolean;
    onClose?: () => void;
}

export default function EditHotelReceptionLayoutDialog({ hidden, data, onClose }: EditHotelReceptionLayoutDialogProps) {
    const [getTranslation] = useTranslation("browsers");

    const [images, setImages] = useState<HotelReceptionBackgroundImagesData>(
        HotelReceptionBackgroundImagesData.create()
    );
    const [name, setName] = useState(data?.name ?? "");
    const [leftImage, setLeftImage] = useState(data?.leftImage ?? "");
    const [rightImage, setRightImage] = useState(data?.rightImage ?? "");
    const [gradientImage, setGradientImage] = useState(data?.gradientImage ?? "");
    const [logoImage, setLogoImage] = useState(data?.logoImage ?? "");

    useEffect(() => {
        const listener = webSocketClient.addProtobuffListener(HotelReceptionBackgroundImagesData, {
            async handle(payload: HotelReceptionBackgroundImagesData) {
                setImages(payload);
            }
        });

        webSocketClient.sendProtobuff(
            GetHotelReceptionBackgroundImagesData,
            GetHotelReceptionBackgroundImagesData.create({})
        );

        return () => {
            webSocketClient.removeProtobuffListener(HotelReceptionBackgroundImagesData, listener);
        };
    }, []);

    const handleApply = useCallback(() => {
        webSocketClient.sendProtobuff(UpdateHotelReceptionLayoutData, UpdateHotelReceptionLayoutData.create({
            id: data?.id,
            name,
            leftImage,
            rightImage,
            gradientImage,
            logoImage
        }));

        onClose?.();
    }, [data, name, leftImage, rightImage, gradientImage, logoImage]);

    return (
        <Dialog
            title={getTranslation(data?.id ? "reception.layouts.editor.edit_title" : "reception.layouts.editor.create_title")} editMode hidden={hidden} onClose={onClose} width={460} height={560} initialPosition="center" style={{ overflow: "visible" }}>
            <DialogContent style={{ gap: 8, overflowY: "auto" }}>
                <b>{getTranslation("reception.layouts.editor.name")}</b>

                <Input value={name} onChange={setName}/>

                <b>{getTranslation("reception.layouts.editor.left_image")}</b>

                <HotelReceptionImagePicker
                    category="left"
                    images={images.left}
                    value={leftImage}
                    placeholder={getTranslation("reception.layouts.editor.select_image")}
                    onChange={setLeftImage}/>

                <b>{getTranslation("reception.layouts.editor.right_image")}</b>

                <HotelReceptionImagePicker
                    category="right"
                    images={images.right}
                    value={rightImage}
                    placeholder={getTranslation("reception.layouts.editor.select_image")}
                    onChange={setRightImage}/>

                <b>{getTranslation("reception.layouts.editor.gradient_image")}</b>

                <HotelReceptionImagePicker
                    category="gradient"
                    images={images.gradient}
                    value={gradientImage}
                    placeholder={getTranslation("reception.layouts.editor.select_image")}
                    onChange={setGradientImage}/>

                <b>{getTranslation("reception.layouts.editor.logo_image")}</b>

                <HotelReceptionImagePicker
                    category="logo"
                    images={images.logo}
                    value={logoImage}
                    placeholder={getTranslation("reception.layouts.editor.select_image")}
                    onChange={setLogoImage}/>

                <div style={{ flex: 1 }}/>

                <div>
                    <DialogButton onClick={handleApply}>
                        {getTranslation(data?.id ? "reception.layouts.editor.update" : "reception.layouts.editor.create")}
                    </DialogButton>
                </div>
            </DialogContent>
        </Dialog>
    );
}
