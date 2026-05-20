"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const data = Array.from({ length: 10 }).map((_, i) => ({
            order: i + 1,
            code: `PRI-${i + 1}`,
            value: `Từ ${i + 1} đến ${i + 2} triệu`,
            createdAt: new Date(),
            updatedAt: new Date()
        }));
        await queryInterface.bulkInsert("Prices", data, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("Prices", null, {});
    },
};
