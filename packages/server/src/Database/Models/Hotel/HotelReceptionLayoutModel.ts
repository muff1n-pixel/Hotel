import { DataTypes, Model, Sequelize } from "sequelize";

export class HotelReceptionLayoutModel extends Model {
    declare id: string;
    declare name: string;
    declare active: boolean;
    declare leftImage: string;
    declare rightImage: string;
    declare gradientImage: string;
    declare logoImage: string;
}

export function initializeHotelReceptionLayoutModel(sequelize: Sequelize) {
    HotelReceptionLayoutModel.init(
        {
            id: {
                type: DataTypes.UUID,
                primaryKey: true
            },
            name: {
                type: new DataTypes.STRING(128),
                allowNull: true
            },
            active: {
                type: DataTypes.BOOLEAN,
                defaultValue: false,
                allowNull: false,
                field: "status"
            },
            leftImage: {
                type: DataTypes.TEXT,
                allowNull: false
            },
            rightImage: {
                type: DataTypes.TEXT,
                allowNull: false
            },
            gradientImage: {
                type: DataTypes.TEXT,
                allowNull: false
            },
            logoImage: {
                type: DataTypes.TEXT,
                allowNull: false
            }
        },
        {
            tableName: "hotel_reception_layouts",
            sequelize
        }
    );
}
