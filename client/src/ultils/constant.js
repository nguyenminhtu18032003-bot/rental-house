export const path = {
  HOME: "/*",
  LOGIN: "login",
  REGISTER: "register",
  HOME__PAGE: ":page",
  CHO_THUE_CAN_HO: "apartment-for-rent",
  CHO_THUE_MAT_BANG: "commercial-space-for-rent",
  NHA_CHO_THUE: "house-for-rent",
  CHO_THUE_PHONG_TRO: "room-for-rent",
  DETAIL_POST__TITLE__POSTID: "post/:title/:postId",
  SEARCH: "search",
  SYSTEM: "/system/*",
  CREATE_POST: "create-post",
  MANAGE_POST: "manage-posts",
  EDIT_ACCOUNT: "edit-account",
  CONTACT: "contact",
  DETAIL_POST: "/post/",
  DETAIL_ALL: "post/*",
  CHAT: "messages",
  CHAT_ALL: "forum",
};

export const location = [
  {
    id: "hcm",
    name: "Phòng trọ Hồ Chí Minh",
    image: "https://images.pexels.com/photos/1018478/pexels-photo-1018478.jpeg",
    provinceCode: "CUID",
  },
  {
    id: "hn",
    name: "Phòng trọ Hà Nội",
    image:
      "https://images.pexels.com/photos/19892915/pexels-photo-19892915/free-photo-of-thanh-ph-m-c-toa-nha-h.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    provinceCode: "NDOE",
  },
  {
    id: "dn",
    name: "Phòng trọ Đà nẵng",
    image:
      "https://images.pexels.com/photos/2162442/pexels-photo-2162442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    provinceCode: "NNAE",
  },
];
