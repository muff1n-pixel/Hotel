import { HotelReceptionLayoutData } from "@pixel63/events";

export type HotelReceptionLayoutPreviewProps = {
    layout: Pick<HotelReceptionLayoutData, "leftImage" | "rightImage" | "gradientImage" | "logoImage">;
    width?: number;
}

export default function HotelReceptionLayoutPreview({ layout, width = 220 }: HotelReceptionLayoutPreviewProps) {
    const height = width * 9 / 16;
    const scale = width / 1920;
    const gradientImage = layout.gradientImage
        ? `url("/assets/reception/backgrounds/gradient/${encodeURIComponent(layout.gradientImage)}")`
        : undefined;

    return (
        <div style={{
            width,
            height,
            position: "relative",
            overflow: "hidden",
            border: "1px solid #808080",
            backgroundColor: "#FFFFFF",
            borderRadius: 3
        }}>
            <div style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 1920,
                height: 1080,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
                backgroundImage: gradientImage,
                backgroundSize: "contain"
            }}>
                {layout.logoImage && (
                    <div style={{
                        position: "absolute",
                        left: 100,
                        top: 0
                    }}>
                        <img alt="" src={`/assets/reception/backgrounds/logo/${encodeURIComponent(layout.logoImage)}`}/>
                    </div>
                )}

                {layout.leftImage && (
                    <div style={{
                        position: "absolute",
                        left: 0,
                        bottom: 0
                    }}>
                        <img alt="" src={`/assets/reception/backgrounds/left/${encodeURIComponent(layout.leftImage)}`}/>
                    </div>
                )}

                {layout.rightImage && (
                    <div style={{
                        position: "absolute",
                        right: 0,
                        bottom: 0
                    }}>
                        <img alt="" src={`/assets/reception/backgrounds/right/${encodeURIComponent(layout.rightImage)}`}/>
                    </div>
                )}
            </div>
        </div>
    );
}
