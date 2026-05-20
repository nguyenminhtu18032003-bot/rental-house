"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const data = Array.from({ length: 10 }).map((_, i) => ({
            id: `ATTR-${i + 1}`,
            price: `${i + 1} triệu/tháng`,
            acreage: `${(i + 1) * 10}m2`,
            published: "Hôm nay",
            hashtag: `#phongtro${i + 1}`,
            createdAt: new Date(),
            updatedAt: new Date()
        }));
        await queryInterface.bulkInsert("Attributes", data, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("Attributes", null, {});
    },
};
