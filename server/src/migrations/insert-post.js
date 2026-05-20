"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const data = Array.from({ length: 10 }).map((_, i) => ({
            id: `POST-${i + 1}`,
            title: `Cho thuê phòng trọ số ${i + 1} giá rẻ`,
            star: "5",
            labelCode: `LBL-${i + 1}`,
            address: `${i + 1} Đường An Dương Vương, Phường 3, Quận 5`,
            attributesId: `ATTR-${i + 1}`,
            categoryCode: "CTPT", // Cho thuê phòng trọ
            priceCode: `PRI-${i + 1}`,
            areaCode: `AREA-${i + 1}`,
            provinceCode: `PRV-${i + 1}`,
            description: `Mô tả chi tiết phòng trọ số ${i + 1}. Đặc điểm nổi bật: an ninh, thoáng mát, khu dân cư đông đúc.`,
            userId: `USER-${i + 1}`,
            overviewId: `OV-${i + 1}`,
            imagesId: `IMG-${i + 1}`,
            priceNumber: i + 1,
            areaNumber: (i + 1) * 10,
            createdAt: new Date(),
            updatedAt: new Date()
        }));
        await queryInterface.bulkInsert("Posts", data, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("Posts", null, {});
    },
};
