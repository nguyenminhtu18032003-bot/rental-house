"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const data = Array.from({ length: 10 }).map((_, i) => ({
            order: i + 1,
            code: `AREA-${i + 1}`,
            value: `Dưới ${(i + 1) * 10}m2`,
            createdAt: new Date(),
            updatedAt: new Date()
        }));
        await queryInterface.bulkInsert("Areas", data, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("Areas", null, {});
    },
};
