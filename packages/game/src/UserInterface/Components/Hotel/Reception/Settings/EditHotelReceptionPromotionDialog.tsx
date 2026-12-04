import {
    GetHotelReceptionPromotionImagesData,
    HotelReceptionPromotionData,
    HotelReceptionPromotionImagesData,
    UpdateHotelReceptionPromotionData
} from "@pixel63/events";
import { webSocketClient } from "@Game/index";
import Dialog from "@UserInterface/Common/Dialog/Dialog";
import DialogContent from "@UserInterface/Common/Dialog/Components/DialogContent";
import DialogButton from "@UserInterface/Common/Dialog/Components/Button/DialogButton";
import Input from "@UserInterface/Common/Form/Components/Input";
import Checkbox from "@UserInterface/Common/Form/Components/Checkbox";
import HotelReceptionImagePicker from "./HotelReceptionImagePicker";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export type EditHotelReceptionPromotionDialogProps = {
    data?: Partial<HotelReceptionPromotionData>;
    hidden?: boolean;
    onClose?: () => void;
}

export default function EditHotelReceptionPromotionDialog({ hidden, data, onClose }: EditHotelReceptionPromotionDialogProps) {
    const [getTranslation] = useTranslation("browsers");
    const [images, setImages] = useState<string[]>([]);
    const [title, setTitle] = useState(data?.title ?? "");
    const [description, setDescription] = useState(data?.description ?? "");
    const [image, setImage] = useState(data?.image ?? "");
    const [buttonText, setButtonText] = useState(data?.buttonText ?? "");
    const [url, setUrl] = useState(data?.url ?? "");
    const [active, setActive] = useState(data?.active ?? false);
    const [sort, setSort] = useState((data?.sort ?? 0).toString());

    useEffect(() => {
        const listener = webSocketClient.addProtobuffListener(HotelReceptionPromotionImagesData, {
            async handle(payload: HotelReceptionPromotionImagesData) {
                setImages(payload.images);
            }
        });

        webSocketClient.sendProtobuff(
            GetHotelReceptionPromotionImagesData,
            GetHotelReceptionPromotionImagesData.create({})
        );

        return () => {
            webSocketClient.removeProtobuffListener(HotelReceptionPromotionImagesData, listener);
        };
    }, []);

    const handleApply = () => {
        webSocketClient.sendProtobuff(UpdateHotelReceptionPromotionData, UpdateHotelReceptionPromotionData.create({
            id: data?.id,
            title,
            description,
            image,
            buttonText,
            url,
            active,
            sort: Number(sort)
        }));

        onClose?.();
    };

    const sortValue = Number(sort);
    const isValid = Boolean(
        title.trim() &&
        description.trim() &&
        buttonText.trim() &&
        url.trim() &&
        sort.trim() &&
        Number.isInteger(sortValue) &&
        sortValue >= -2147483648 &&
        sortValue <= 2147483647
    );

    return (
        <Dialog
            title={getTranslation(data?.id ? "reception.promotions.editor.edit_title" : "reception.promotions.editor.create_title")}
            editMode
            hidden={hidden}
            onClose={onClose}
            width={460}
            height={620}
            initialPosition="center"
            style={{ overflow: "visible" }}>
            <DialogContent style={{ gap: 8, overflowY: "auto" }}>
                <b>{getTranslation("reception.promotions.editor.title")}</b>
                <Input value={title} onChange={setTitle} maxLength={128}/>

                <b>{getTranslation("reception.promotions.editor.description")}</b>
                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.currentTarget.value)}
                    maxLength={2000}
                    style={{
                        minHeight: 72,
                        resize: "vertical",
                        border: "1px solid #808080",
                        borderRadius: 6,
                        padding: 5,
                        font: "inherit"
                    }}/>

                <b>{getTranslation("reception.promotions.editor.image")}</b>
                <HotelReceptionImagePicker
                    category="promos"
                    images={images}
                    value={image}
                    placeholder={getTranslation("reception.promotions.editor.select_image")}
                    allowNone
                    noneLabel={getTranslation("reception.promotions.editor.no_image")}
                    onChange={setImage}/>

                <b>{getTranslation("reception.promotions.editor.sort")}</b>
                <Input type="number" step={1} value={sort} onChange={setSort}/>

                <b>{getTranslation("reception.promotions.editor.button_text")}</b>
                <Input value={buttonText} onChange={setButtonText} maxLength={64}/>

                <b>{getTranslation("reception.promotions.editor.url")}</b>
                <Input value={url} onChange={setUrl}/>

                <Checkbox
                    label={getTranslation("reception.promotions.editor.active")}
                    value={active}
                    onChange={setActive}/>

                <div style={{ flex: 1 }}/>

                <div>
                    <DialogButton disabled={!isValid} onClick={handleApply}>
                        {getTranslation(data?.id ? "reception.promotions.editor.update" : "reception.promotions.editor.create")}
                    </DialogButton>
                </div>
            </DialogContent>
        </Dialog>
    );
}
