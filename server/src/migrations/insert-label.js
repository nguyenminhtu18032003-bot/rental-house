"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const data = Array.from({ length: 10 }).map((_, i) => ({
            code: `LBL-${i + 1}`,
            value: `Nhãn tìm kiếm ${i + 1}`,
            createdAt: new Date(),
            updatedAt: new Date()
        }));
        await queryInterface.bulkInsert("Labels", data, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("Labels", null, {});
    },
};
