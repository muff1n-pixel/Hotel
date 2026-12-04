import { DataTypes, Model, Sequelize } from "sequelize";

export class HotelReceptionPromotionModel extends Model {
    declare id: string;
    declare title: string;
    declare description: string;
    declare image: string;
    declare buttonText: string;
    declare url: string;
    declare active: boolean;
    declare sort: number;
}

export function initializeHotelReceptionPromotionModel(sequelize: Sequelize) {
    HotelReceptionPromotionModel.init(
        {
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
            }
        },
        {
            tableName: "hotel_reception_promotions",
            sequelize
        }
    );
}
