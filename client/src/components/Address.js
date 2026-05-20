import React, { memo, useEffect, useState } from "react";
import { Select, InputReadOnly } from "../components";
import { useSelector } from "react-redux";
import {
  apiGetPublicProvinces,
  apiGetPublicDistrict,
  apiGetPublicWard,
} from "../services";

const Address = ({ setPayload, invalidFields, setInvalidFields }) => {
  const { dataEdit } = useSelector((state) => state.post);

  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);

  const [province, setProvince] = useState("");
  const [district, setDistrict] = useState("");
  const [ward, setWard] = useState("");
  const [houseNumber, setHouseNumber] = useState("");

  const [reset, setReset] = useState(false);

  // ================== LOAD PROVINCES ==================
  useEffect(() => {
    const fetchPublicProvince = async () => {
      const response = await apiGetPublicProvinces();
      if (response.status === 200) {
        // Transform về format cũ
        const formatted = response.data.map((item) => ({
          province_id: item.code,
          province_name: item.name,
        }));
        setProvinces(formatted);
      }
    };
    fetchPublicProvince();
  }, []);

  // ================== LOAD DISTRICTS ==================
  useEffect(() => {
    setDistrict("");
    setWard("");

    const fetchPublicDistrict = async () => {
      const response = await apiGetPublicDistrict(province);
      if (response.status === 200) {
        const formatted = (response.data.districts || []).map((item) => ({
          district_id: item.code,
          district_name: item.name,
        }));
        setDistricts(formatted);
      }
    };

    if (province) {
      fetchPublicDistrict();
      setReset(false);
    } else {
      setDistricts([]);
      setReset(true);
    }
  }, [province]);

  // ================== LOAD WARDS ==================
  useEffect(() => {
    setWard("");

    const fetchPublicWard = async () => {
      const response = await apiGetPublicWard(district);
      if (response.status === 200) {
        const formatted = (response.data.wards || []).map((item) => ({
          ward_id: item.code,
          ward_name: item.name,
        }));
        setWards(formatted);
      }
    };

    if (district) {
      fetchPublicWard();
      setReset(false);
    } else {
      setWards([]);
      setReset(true);
    }
  }, [district]);

  // ================== EDIT MODE ==================
  useEffect(() => {
    if (dataEdit && provinces.length > 0) {
      const addressArr = dataEdit?.address?.split(",");

      const foundProvince = provinces.find(
        (item) =>
          item.province_name ===
          addressArr[addressArr.length - 1]?.trim()
      );

      setProvince(foundProvince ? foundProvince.province_id : "");
    }
  }, [provinces, dataEdit]);

  useEffect(() => {
    if (dataEdit && districts.length > 0) {
      const addressArr = dataEdit?.address?.split(",");

      const foundDistrict = districts.find(
        (item) =>
          item.district_name ===
          addressArr[addressArr.length - 2]?.trim()
      );

      setDistrict(foundDistrict ? foundDistrict.district_id : "");
    }
  }, [districts, dataEdit]);

  // ================== BUILD ADDRESS ==================
  useEffect(() => {
    const provinceName =
      provinces.find((item) => item.province_id === province)
        ?.province_name || "";

    const districtName =
      districts.find((item) => item.district_id === district)
        ?.district_name || "";

    const wardName =
      wards.find((item) => item.ward_id === ward)?.ward_name || "";

    const fullAddress = `${houseNumber ? `${houseNumber}, ` : ""}${wardName ? `${wardName}, ` : ""
      }${districtName ? `${districtName}, ` : ""}${provinceName}`;

    setPayload((prev) => ({
      ...prev,
      address: fullAddress,
      province: provinceName,
    }));
  }, [province, district, ward, houseNumber]);

  return (
    <div className="card-surface p-5 md:p-7">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl text-[var(--color-primary)]">Địa chỉ cho thuê</h2>
          <p className="section-subtitle mt-2">
            Điền đầy đủ thông tin khu vực để bản đồ và địa chỉ hiển thị chính xác.
          </p>
        </div>
        <span className="badge badge-primary">Bước 1</span>
      </div>

      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            invalidFields={invalidFields}
            setInvalidFields={setInvalidFields}
            type="province"
            value={province}
            setValue={setProvince}
            options={provinces}
            label={"Tỉnh/Thành Phố"}
          />

          <Select
            invalidFields={invalidFields}
            setInvalidFields={setInvalidFields}
            reset={reset}
            type="district"
            value={district}
            setValue={setDistrict}
            options={districts}
            label={"Quận/Huyện"}
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          <input
            type="text"
            value={houseNumber}
            onChange={(e) => setHouseNumber(e.target.value)}
            className="form-control"
            placeholder="Số nhà"
          />
        </div>

        <InputReadOnly
          label={"Địa chỉ chính xác"}
          value={`${houseNumber ? `${houseNumber}, ` : ""}${wards.find((item) => item.ward_id === ward)?.ward_name
              ? `${wards.find((item) => item.ward_id === ward)?.ward_name}, `
              : ""
            }${districts.find((item) => item.district_id === district)
              ?.district_name
              ? `${districts.find(
                (item) => item.district_id === district
              )?.district_name}, `
              : ""
            }${provinces.find((item) => item.province_id === province)
              ?.province_name || ""
            }`}
        />
      </div>
    </div>
  );
};

export default memo(Address);
