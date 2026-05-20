export const formatVietnameseToString = (keyword) => {
  const routeMap = {
    "cho thue can ho": "apartment-for-rent",
    "cho thue mat bang": "commercial-space-for-rent",
    "nha cho thue": "house-for-rent",
    "cho thue phong tro": "room-for-rent",
  };

  const normalizedKeyword = keyword
    ?.toLowerCase()
    ?.normalize("NFD")
    ?.replace(/[\u0300-\u036f]/g, "");

  if (routeMap[normalizedKeyword]) return routeMap[normalizedKeyword];

  return keyword
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(" ")
    .join("-");
};
