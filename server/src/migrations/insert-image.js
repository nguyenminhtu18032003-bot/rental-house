"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const data = Array.from({ length: 10 }).map((_, i) => ({
            id: `IMG-${i + 1}`,
            image: `["https://picsum.photos/400/300?random=${i + 1}"]`,
            createdAt: new Date(),
            updatedAt: new Date()
        }));
        await queryInterface.bulkInsert("Images", data, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("Images", null, {});
    },
};
