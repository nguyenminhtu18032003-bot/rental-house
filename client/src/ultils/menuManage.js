import icons from "./icons";
import { path } from "./constant";

const { ImPencil2, MdOutlineLibraryBooks, BiUserPin, MdOutlineContactMail } =
  icons;

const menuManage = [
  {
    id: 1,
    text: "Đăng tin cho thuê",
    path: `/system/${path.CREATE_POST}`,
    icon: <ImPencil2 />,
  },
  {
    id: 2,
    text: "Quản lý tin đăng",
    path: `/system/${path.MANAGE_POST}`,
    icon: <MdOutlineLibraryBooks />,
  },
  {
    id: 4,
    text: "Thông tin tài khoản",
    path: `/system/${path.EDIT_ACCOUNT}`,
    icon: <BiUserPin />,
  },
  {
    id: 5,
    text: "Liên hệ",
    path: `/${path.CONTACT}`,
    icon: <MdOutlineContactMail />,
  },
];

export default menuManage;
