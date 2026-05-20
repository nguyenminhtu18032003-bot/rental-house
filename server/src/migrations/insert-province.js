"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const data = Array.from({ length: 10 }).map((_, i) => ({
            code: `PRV-${i + 1}`,
            value: `Tỉnh thành ${i + 1}`,
            createdAt: new Date(),
            updatedAt: new Date()
        }));
        await queryInterface.bulkInsert("Provinces", data, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("Provinces", null, {});
    },
};
