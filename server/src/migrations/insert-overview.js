"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const data = Array.from({ length: 10 }).map((_, i) => ({
            id: `OV-${i + 1}`,
            code: `OVC-${i + 1}`,
            area: `Khu vực ${i + 1}`,
            type: "Phòng trọ",
            target: "Tất cả",
            bonus: "Không",
            created: "Thứ 2, 00:00",
            expired: "Thứ 3, 00:00",
            createdAt: new Date(),
            updatedAt: new Date()
        }));
        await queryInterface.bulkInsert("Overviews", data, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("Overviews", null, {});
    },
};
