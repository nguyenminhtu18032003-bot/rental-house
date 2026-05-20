import React, { useState } from "react";
import { InputReadOnly, InputFormV2, Button } from "../../components";
import anonAvatar from "../../assets/anonAvt.png";
import { useSelector, useDispatch } from "react-redux";
import { apiUpdateUser } from "../../services";
import { fileToBase64, blobToBase64 } from "../../ultils/Common/tobase64";
import { getCurrent } from "../../store/actions";
import Swal from "sweetalert2";

const EditAccount = () => {
  const { currentData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [payload, setPayload] = useState({
    name: currentData?.name || "",
    avatar: blobToBase64(currentData?.avatar) || "",
    fbUrl: currentData?.fbUrl || "",
    zalo: currentData?.zalo || "",
  });

  const handleSubmit = async () => {
    const response = await apiUpdateUser(payload);
    if (response?.data.err === 0) {
      Swal.fire(
        "Done!",
        "Chỉnh sửa thông tin cá nhân thành công",
        "success"
      ).then(() => {
        dispatch(getCurrent());
      });
    } else {
      Swal.fire(
        "Oops!",
        "Chỉnh sửa thông tin cá nhân không thành công",
        "error"
      );
    }
  };

  const handleUploadFile = async (e) => {
    const imageBase64 = await fileToBase64(e.target.files[0]);
    setPayload((prev) => ({ ...prev, avatar: imageBase64 }));
  };

  return (
    <div className="px-0">
      <div className="mb-8">
        <h1 className="section-title">Chỉnh sửa thông tin cá nhân</h1>
        <p className="section-subtitle mt-2">Làm mới hồ sơ với bố cục hai cột rõ ràng, sang trọng và dễ thao tác hơn.</p>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-[280px_minmax(0,1fr)] gap-6 items-start">
        <div className="card-surface p-8 flex flex-col items-center text-center">
          <img
            src={payload.avatar || anonAvatar}
            alt="avatar"
            className="w-[120px] h-[120px] rounded-full object-cover border-[3px] border-[var(--color-primary-light)]"
          ></img>
          <h2 className="text-3xl mt-5 text-[var(--color-primary)]">{payload.name || "Người dùng"}</h2>
          <span className="badge badge-primary mt-4">
            Mã thành viên #{currentData?.id?.match(/\d/g).join("")?.slice(0, 6) || ""}
          </span>
          <div className="mt-6 w-full text-left">
            <p className="text-sm text-[var(--color-text-muted)]">Số điện thoại</p>
            <p className="font-semibold mt-1">{currentData?.phone}</p>
            <small className="mt-3 inline-block text-[var(--color-primary-light)] cursor-pointer">
              Đổi số điện thoại
            </small>
          </div>
        </div>
        <div className="card-surface p-6 md:p-8">
      <div className="w-full py-2 flex flex-col gap-6 mb-6">
        <InputReadOnly
          value={
            `#${currentData?.id?.match(/\d/g).join("")?.slice(0, 6)}` || ""
          }
          direction="flex-row"
          label="Mã thành viên"
        ></InputReadOnly>
        <InputReadOnly
          value={currentData?.phone}
          direction="flex-row"
          label="Số điện thoại"
          editPhone
        ></InputReadOnly>
      </div>
      <div className="w-full py-2 flex flex-col gap-6 mb-6">
        <InputFormV2
          name="name"
          setValue={setPayload}
          value={payload.name}
          direction="flex-row"
          label="Tên hiển thị"
        ></InputFormV2>
        <InputFormV2
          name="zalo"
          setValue={setPayload}
          value={payload.zalo}
          direction="flex-row"
          label="Zalo"
        ></InputFormV2>
        <InputFormV2
          name="fbUrl"
          setValue={setPayload}
          value={payload.fbUrl}
          direction="flex-row"
          label="Facebook"
        ></InputFormV2>
      </div>
      <div className="flex w-full py-4 mb-6">
        <label htmlFor="password" className="font-semibold text-[15px] text-[var(--color-text)] w-48 flex-none">
          Mật khẩu
        </label>
        <small className="flex-auto text-[var(--color-primary-light)] italic cursor-pointer">
          Đổi mật khẩu
        </small>
      </div>
      <div className="flex flex-col md:flex-row w-full py-4 mb-8 gap-3">
        <label htmlFor="avatar" className="font-semibold text-[15px] text-[var(--color-text)] w-48 flex-none">
          Ảnh đại diện
        </label>
        <div className="flex-auto border border-dashed border-[var(--color-border)] rounded-[var(--radius-md)] p-6 bg-[var(--color-primary-pale)]/40 hover:bg-[var(--color-primary-pale)] transition-colors">
          <p className="text-[var(--color-text-muted)] mb-3">Tải ảnh đại diện mới để cập nhật hồ sơ.</p>
          <input
            type="file"
            id="avatar"
            className="appearance-none"
            onChange={handleUploadFile}
          ></input>
        </div>
      </div>
      <div className="w-full flex items-center justify-center">
        <Button
          text={"Cập nhật"}
          rounded="rounded-[var(--radius-md)]"
          type="submit"
          fullWidth="w-full"
          onClick={handleSubmit}
        ></Button>
      </div>
        </div>
      </div>
    </div>
  );
};

export default EditAccount;
