"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const data = [
            {
                code: "CTCH",
                value: "Cho thuê căn hộ",
                header: "Cho Thuê Căn Hộ Chung Cư, Giá Rẻ, Mới Nhất 2022",
                subheader: "Cho thuê căn hộ - Kênh đăng tin cho thuê căn hộ số 1: giá rẻ, chính chủ, đầy đủ tiện nghi.",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                code: "CTMB",
                value: "Cho thuê mặt bằng",
                header: "Cho Thuê Mặt Bằng, Cho Thuê Văn Phòng, Cửa Hàng, Kiot, Mới Nhất 2022",
                subheader: "Cho thuê mặt bằng - Kênh đăng tin cho thuê mặt bằng, cho thuê cửa hàng, cho thuê kiot số 1.",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                code: "CTPT",
                value: "Cho thuê phòng trọ",
                header: "Cho Thuê Phòng Trọ, Giá Rẻ, Tiện Nghi, Mới Nhất 2022",
                subheader: "Cho thuê phòng trọ - Kênh thông tin số 1 về phòng trọ giá rẻ, phòng trọ sinh viên.",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                code: "NCT",
                value: "Nhà cho thuê",
                header: "Cho Thuê Nhà Nguyên Căn, Giá Rẻ, Chính Chủ, Mới Nhất 2022",
                subheader: "Cho thuê nhà nguyên căn - Kênh đăng tin cho thuê nhà số 1: giá rẻ, chính chủ, miễn trung gian.",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            ...Array.from({ length: 6 }).map((_, i) => ({
                code: `CAT-${i + 5}`,
                value: `Danh mục khác ${i + 5}`,
                header: `Tiêu đề danh mục ${i + 5}`,
                subheader: `Mô tả danh mục ${i + 5}`,
                createdAt: new Date(),
                updatedAt: new Date()
            }))
        ];
        await queryInterface.bulkInsert("Categories", data, {});
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("Categories", null, {});
    },
};
