import { randomUUID } from "node:crypto";
import { DataTypes, QueryInterface } from "sequelize";
import type { Migration } from "sequelize-cli";

export default {
    up: (queryInterface: QueryInterface): Promise<void> => queryInterface.sequelize.transaction(
        async (transaction) => {
            await queryInterface.createTable("hotel_reception_promotions", {
                id: {
                    type: DataTypes.UUID,
                    primaryKey: true
                },
                title: {
                    type: new DataTypes.STRING(128),
                    allowNull: false
                },
                description: {
                    type: DataTypes.TEXT,
                    allowNull: false
                },
                image: {
                    type: DataTypes.TEXT,
                    allowNull: false
                },
                buttonText: {
                    type: new DataTypes.STRING(64),
                    allowNull: false
                },
                url: {
                    type: DataTypes.TEXT,
                    allowNull: false
                },
                active: {
                    type: DataTypes.BOOLEAN,
                    allowNull: false,
                    defaultValue: false
                },
                sort: {
                    type: DataTypes.INTEGER,
                    allowNull: false,
                    defaultValue: 0
                },
                createdAt: {
                    type: DataTypes.DATE,
                    allowNull: false
                },
                updatedAt: {
                    type: DataTypes.DATE,
                    allowNull: false
                }
            }, { transaction });

            const now = new Date();
            await queryInterface.bulkInsert("hotel_reception_promotions", [{
                id: randomUUID(),
                title: "Connect to the Pixel63 development Discord",
                description: "There is a Discord server that follows the development of the Pixel63 client. Join it to participate in discussions!",
                image: "discord.png",
                buttonText: "Join the Discord server",
                url: "/discord",
                active: true,
                createdAt: now,
                updatedAt: now
            }], { transaction });
        }
    ),

    down: (queryInterface: QueryInterface): Promise<void> => queryInterface.sequelize.transaction(
        async (transaction) => {
            await queryInterface.dropTable("hotel_reception_promotions", { transaction });
        }
    )
} satisfies Migration;
