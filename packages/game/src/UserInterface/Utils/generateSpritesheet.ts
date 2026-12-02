import NodeSpriteGenerator from "node-sprite-generator";
import { readdirSync, writeFileSync } from "fs";
import path from "path";

export function createSpritesheet() {
    // sprite generator is having issues creating the file
    writeFileSync("spritesheet.png", "");

    const files = readdirSync("./src/UserInterface/images/", {
        recursive: true,
        withFileTypes: true
    });


    const filteredFiles = files.filter((file) => {
        if(!file.isFile() || !file.name.toLowerCase().endsWith(".png")) {
            return false;
        }

        return true;
    });

    const mappedFiles = filteredFiles.map((file) => path.join(file.parentPath, file.name));

    const sortedFiles = mappedFiles.sort((a, b) => b.localeCompare(a));

    NodeSpriteGenerator({
        compositor: "jimp",
        src: sortedFiles,
        layout: "packed",
        stylesheet: "css",
        spritePath: "./src/UserInterface/Styles/spritesheet.png",
        stylesheetPath: "./src/UserInterface/Styles/spritesheet.css",
        stylesheetOptions: {
            nameMapping: ((file: string) => {
                let name = file.split('/').filter((directory) => !(directory === '.' || directory === 'images')).join('_').replace('.png', '').replace('src_UserInterface_', '');

                if(name.endsWith("_hover")) {
                    name = name.substring(0, name.length - "_hover".length) + ":hover";
                }
                else if(name.endsWith("_active")) {
                    name = name.substring(0, name.length - "_active".length) + ":active";
                }

                return `sprite_${name}`;
            }) as any
        }
    }, function (error) {
        if(error) {
            throw new Error(error.message);
        }
    });
}

createSpritesheet();
