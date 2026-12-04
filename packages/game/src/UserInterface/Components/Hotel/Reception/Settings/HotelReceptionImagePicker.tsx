import { useState } from "react";

export type HotelReceptionImageCategory = "left" | "right" | "logo" | "gradient" | "promos";

export type HotelReceptionImagePickerProps = {
    category: HotelReceptionImageCategory;
    images: string[];
    value: string;
    placeholder: string;
    allowNone?: boolean;
    noneLabel?: string;
    onChange: (image: string) => void;
}

export default function HotelReceptionImagePicker({ category, images, value, placeholder, allowNone, noneLabel, onChange }: HotelReceptionImagePickerProps) {
    const [expanded, setExpanded] = useState(false);

    const getImageUrl = (image: string) => {
        const folder = category === "promos"
            ? "promos"
            : `backgrounds/${category}`;

        return `/assets/reception/${folder}/${encodeURIComponent(image)}`;
    };

    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            gap: 5
        }}>
            <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} style={{
                width: "100%",
                boxSizing: "border-box",
                minHeight: 64,
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: 4,
                border: "1px solid #808080",
                borderRadius: 6,
                background: "#FFFFFF",
                color: "#000000",
                fontFamily: "inherit",
                fontSize: 12,
                textAlign: "left",
                cursor: "pointer"
            }}>
                <div style={{
                    width: 104,
                    height: 54,
                    flex: "0 0 104px",
                    overflow: "hidden",
                    background: "#E8E8E8"
                }}>
                    {value && (
                        <img src={getImageUrl(value)} alt={value} loading="lazy" style={{
                            width: "100%",
                            height: "100%",
                            objectFit: (category === "gradient")?("fill"):("contain")
                        }} />
                    )}
                </div>

                <span title={value} style={{
                    flex: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                }}>
                    {value || placeholder}
                </span>

                <span className="sprite_forms_arrow" />
            </button>

            {expanded && (
                <div style={{
                    maxHeight: 180,
                    overflowY: "auto",
                    padding: 5,
                    border: "1px solid #808080",
                    borderRadius: 6,
                    background: "#FFFFFF"
                }}>
                    {images.length > 0 || allowNone ? (
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fill, minmax(84px, 1fr))",
                            gap: 5
                        }}>
                            {allowNone && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        onChange("");
                                        setExpanded(false);
                                    }}
                                    style={{
                                        minWidth: 0,
                                        minHeight: 76,
                                        padding: 3,
                                        border: `1px solid ${value ? "#B0B0B0" : "#276B9A"}`,
                                        borderRadius: 4,
                                        background: value ? "#FFFFFF" : "#E3F0F8",
                                        color: "#000000",
                                        cursor: "pointer"
                                    }}>
                                    {noneLabel}
                                </button>
                            )}
                            {images.map((image) => (
                                <button
                                    key={image}
                                    type="button"
                                    title={image}
                                    onClick={() => {
                                        onChange(image);
                                        setExpanded(false);
                                    }}
                                    style={{
                                        minWidth: 0,
                                        padding: 3,
                                        border: `1px solid ${image === value ? "#276B9A" : "#B0B0B0"}`,
                                        borderRadius: 4,
                                        background: image === value ? "#E3F0F8" : "#FFFFFF",
                                        cursor: "pointer"
                                    }}>
                                    <div style={{
                                        height: 56,
                                        overflow: "hidden",
                                        background: "#E8E8E8"
                                    }}>
                                        <img src={getImageUrl(image)} alt={image} loading="lazy" style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: (category === "gradient")?("fill"):("contain")
                                        }} />
                                    </div>

                                    <div style={{
                                        marginTop: 3,
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        whiteSpace: "nowrap",
                                        color: "#000000",
                                        fontSize: 10,
                                        textAlign: "left"
                                    }}>
                                        {image}
                                    </div>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div style={{ padding: 8, color: "#000000", fontSize: 12 }}>
                            {placeholder}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
