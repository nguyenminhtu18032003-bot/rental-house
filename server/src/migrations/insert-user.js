"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const data = Array.from({ length: 10 }).map((_, i) => ({
            id: `USER-${i + 1}`,
            name: `Người dùng ${i + 1}`,
            password: `$2a$10$xyzFakeHashedPassword${i + 1}`, // Giả lập hash password
            phone: `090912345${i}`,
            zalo: `090912345${i}`,
            fbUrl: `https://facebook.com/user${i + 1}`,
            avatar: null,
            createdAt: new Date(),
            updatedAt: new Date()
        }));
        await queryInterface.bulkInsert("Users", data, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("Users", null, {});
    },
};
