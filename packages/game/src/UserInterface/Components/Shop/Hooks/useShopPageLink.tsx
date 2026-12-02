import { webSocketClient } from "@Game/index";
import { GetShopPageLinkData, ShopPageLinkData } from "@pixel63/events";
import { useDialogs } from "@UserInterface/Hooks/useDialogs";
import { useCallback, useEffect, useState } from "react";

export default function useShopPageLink(type?: string) {
    const dialogs = useDialogs();

    const [data, setData] = useState<ShopPageLinkData>();
    
    useEffect(() => {
        if(!type) {
            return;
        }
        
        const listener = webSocketClient.addProtobuffListener(ShopPageLinkData, {
            async handle(payload: ShopPageLinkData) {
                if(payload.type === type) {
                    setData(payload);

                    webSocketClient.removeProtobuffListener(ShopPageLinkData, listener);
                }
            },
        });

        webSocketClient.sendProtobuff(GetShopPageLinkData, GetShopPageLinkData.create({
            type
        }));

        return () => {
            webSocketClient.removeProtobuffListener(ShopPageLinkData, listener);
        };
    }, [type]);

    const openShopPage = useCallback(() => {
        if(!data) {
            return;
        }

        dialogs.openUniqueDialog("shop", {
            requestedPage: {
                id: data.pageId,
                category: data.category
            }
        });
    }, [data]);

    return {
        data,
        openShopPage
    };
}
