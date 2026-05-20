import db from "../models";
const { Op, Sequelize } = require("sequelize");
import { v4 as generateId } from "uuid";
import generateCode from "../ultils/generateCode";
import moment from "moment";
import generateDate from "../ultils/generateDate";

const normalizeRange = (value) => {
  if (Array.isArray(value)) return value.map(Number).filter(Number.isFinite);
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => Number(item))
      .filter(Number.isFinite);
  }
  return [];
};

export const getPostsService = () =>
  new Promise(async (resolve, reject) => {
    try {
      const response = await db.Post.findAll({
        raw: true,
        nest: true,
        include: [
          { model: db.Image, as: "images", attributes: ["image"] },
          {
            model: db.Attribute,
            as: "attributes",
            attributes: ["price", "acreage", "published", "hashtag"],
          },
          {
            model: db.User,
            as: "user",
            attributes: ["name", "zalo", "phone", "avatar"],
          },
        ],
        attributes: ["id", "title", "star", "address", "description"],
      });
      resolve({
        err: response ? 0 : 1,
        msg: response ? "Get all posts successfully" : "Get all posts failed",
        response,
      });
    } catch (error) {
      reject(error);
    }
  });

export const getPostsLimitService = (
  page,
  { limitPost, order, keyword, ...query },
  { priceNumber, areaNumber }
) =>
  new Promise(async (resolve, reject) => {
    try {
      const currentPage = !page || +page <= 1 ? 1 : +page;
      const limit = +limitPost || +process.env.LIMIT;

      const filters = { ...query };

      const normalizedKeyword = Array.isArray(keyword)
        ? keyword[0]
        : keyword;

      const normalizedPriceRange = normalizeRange(priceNumber);
      const normalizedAreaRange = normalizeRange(areaNumber);

      const sortOrder =
        order === "createdAt,DESC"
          ? [["createdAt", "DESC"]]
          : [["createdAt", "ASC"]];

      // ✅ filter price
      if (normalizedPriceRange.length === 2) {
        filters.priceNumber = { [Op.between]: normalizedPriceRange };
      }

      // ✅ filter area
      if (normalizedAreaRange.length === 2) {
        filters.areaNumber = { [Op.between]: normalizedAreaRange };
      }

      // ✅ FIX keyword search (QUAN TRỌNG)
      if (normalizedKeyword?.trim()) {
        filters.title = {
          [Op.like]: `%${normalizedKeyword.trim()}%`,
        };
      }

      // ✅ DEBUG (giữ lại để test)
      console.log("INPUT:", {
        page,
        limitPost,
        order,
        keyword,
        query,
        priceNumber,
        areaNumber,
      });
      console.log("FILTER:", filters);

      const response = await db.Post.findAndCountAll({
        where: filters,
        raw: true,
        nest: true,
        offset: (currentPage - 1) * limit,
        limit,
        order: sortOrder,
        logging: console.log, // 👈 log SQL
        include: [
          { model: db.Image, as: "images", attributes: ["image"] },
          {
            model: db.Attribute,
            as: "attributes",
            attributes: ["price", "acreage", "published", "hashtag"],
          },
          {
            model: db.User,
            as: "user",
            attributes: ["id", "name", "zalo", "phone", "avatar"],
          },
          {
            model: db.Overview,
            as: "overviews",
          },
          {
            model: db.Label,
            as: "labelData",
            attributes: {
              exclude: ["createdAt", "updatedAt"],
            },
          },
        ],
        attributes: ["id", "title", "star", "address", "description"],
      });

      console.log("RESULT COUNT:", response?.count);
      console.log("RESULT ROWS:", response?.rows);

      resolve({
        err: response ? 0 : 1,
        msg: response
          ? "Get posts limit successfully"
          : "Get all posts failed",
        response,
      });
    } catch (error) {
      console.log("ERROR:", error);
      reject(error);
    }
  });

export const getNewPostService = () =>
  new Promise(async (resolve, reject) => {
    try {
      const response = await db.Post.findAll({
        raw: true,
        nest: true,
        offset: 0,
        order: [["createdAt", "DESC"]],
        limit: +process.env.LIMIT,
        include: [
          { model: db.Image, as: "images", attributes: ["image"] },
          {
            model: db.Attribute,
            as: "attributes",
            attributes: ["price", "acreage", "published", "hashtag"],
          },
        ],
        attributes: ["id", "title", "star", "createdAt"],
      });
      resolve({
        err: response ? 0 : 1,
        msg: response ? "OK" : "Getting posts is failed.",
        response,
      });
    } catch (error) {
      reject(error);
    }
  });

export const createNewPostService = (body, userId) =>
  new Promise(async (resolve, reject) => {
    try {
      const attributesId = generateId();
      const imagesId = generateId();
      const overviewId = generateId();
      const labelCode = generateCode(body.label);
      const hashtag = `#${Math.floor(Math.random() * Math.pow(10, 6))}`;
      const currentDate = generateDate();
      await db.Post.create({
        id: generateId(),
        title: body.title || null,
        labelCode,
        address: body.address || null,
        attributesId,
        categoryCode: body.categoryCode || null,
        description: JSON.stringify(body.description) || null,
        userId,
        overviewId,
        imagesId,
        areaCode: body.areaCode || null,
        priceCode: body.priceCode || null,
        provinceCode: body?.province?.includes("ThÃ nh phá»‘")
          ? generateCode(body.province?.replace("ThÃ nh phá»‘ ", ""))
          : generateCode(body.province?.replace("Tá»‰nh ", "")) || null,
        areaNumber: body.areaNumber,
        priceNumber: body.priceNumber,
      });
      await db.Attribute.create({
        id: attributesId,
        price:
          +body.priceNumber < 1
            ? `${+body.priceNumber * 1000000} Ä‘á»“ng/thÃ¡ng`
            : `${body.priceNumber} trieÌ£Ì‚u/thÃ¡ng`,
        acreage: `${+body.areaNumber}m2`,
        published: moment(new Date()).format("DD/MM/YYYY"),
        hashtag,
      });
      await db.Image.create({
        id: imagesId,
        image: JSON.stringify(body?.images),
      });
      await db.Overview.create({
        id: overviewId,
        code: hashtag,
        area: body.label,
        type: body.category,
        target: body.target,
        bonus: "Tin thÆ°á»ng",
        created: currentDate.today,
        expired: currentDate.expireDate,
      });
      await db.Province.findOrCreate({
        where: {
          [Op.or]: [
            { value: body.province?.replace("ThÃ nh phá»‘ ", "") },
            { value: body.province?.replace("Tá»‰nh ", "") },
          ],
        },
        defaults: {
          code: body?.province?.includes("ThÃ nh phá»‘")
            ? generateCode(body.province?.replace("ThÃ nh phá»‘ ", ""))
            : generateCode(body.province?.replace("Tá»‰nh ", "")),
          value: body?.province?.includes("ThÃ nh phá»‘")
            ? body.province?.replace("ThÃ nh phá»‘ ", "")
            : body.province?.replace("Tá»‰nh ", ""),
        },
      });
      await db.Label.findOrCreate({
        where: {
          code: labelCode,
        },
        defaults: {
          code: labelCode,
          value: body.label,
        },
      });
      resolve({
        err: 0,
        msg: "OK",
      });
    } catch (error) {
      reject(error);
    }
  });

export const getPostsLimitAdminService = (page, id, query) =>
  new Promise(async (resolve, reject) => {
    try {
      let offset = !page || +page <= 1 ? 0 : +page - 1;
      const queries = { ...query, userId: id };
      const response = await db.Post.findAndCountAll({
        where: queries,
        raw: true,
        nest: true,
        offset: offset * +process.env.LIMIT,
        limit: +process.env.LIMIT,
        order: [["createdAt", "DESC"]],
        include: [
          { model: db.Image, as: "images", attributes: ["image"] },
          {
            model: db.Attribute,
            as: "attributes",
            attributes: ["price", "acreage", "published", "hashtag"],
          },
          {
            model: db.User,
            as: "user",
            attributes: ["name", "zalo", "phone", "avatar"],
          },
          {
            model: db.Overview,
            as: "overviews",
          },
        ],
      });
      resolve({
        err: response ? 0 : 1,
        msg: response
          ? "Get posts limit admin successfully"
          : "Get all posts failed",
        response,
      });
    } catch (error) {
      reject(error);
    }
  });

export const updatePostService = ({
  postId,
  overviewId,
  imagesId,
  attributesId,
  ...body
}) =>
  new Promise(async (resolve, reject) => {
    try {
      const labelCode = generateCode(body.label);
      await db.Post.update(
        {
          title: body.title || null,
          labelCode,
          address: body.address || null,
          categoryCode: body.categoryCode || null,
          description: JSON.stringify(body.description) || null,
          areaCode: body.areaCode || null,
          priceCode: body.priceCode || null,
          provinceCode: body?.province?.includes("ThÃ nh phá»‘")
            ? generateCode(body.province?.replace("ThÃ nh phá»‘ ", ""))
            : generateCode(body.province?.replace("Tá»‰nh ", "")) || null,
          areaNumber: body.areaNumber,
          priceNumber: body.priceNumber,
        },
        { where: { id: postId } }
      );

      await db.Attribute.update(
        {
          price:
            +body.priceNumber < 1
              ? `${+body.priceNumber * 1000000} Ä‘á»“ng/thÃ¡ng`
              : `${body.priceNumber} trieÌ£Ì‚u/thÃ¡ng`,
          acreage: `${+body.areaNumber}m2`,
        },
        { where: { id: attributesId } }
      );

      await db.Image.update(
        {
          image: JSON.stringify(body?.images),
        },
        { where: { id: imagesId } }
      );

      await db.Overview.update(
        {
          area: body.label,
          type: body.category,
          target: body.target,
        },
        { where: { id: overviewId } }
      );

      await db.Province.findOrCreate({
        where: {
          [Op.or]: [
            { value: body.province?.replace("ThÃ nh phá»‘ ", "") },
            { value: body.province?.replace("Tá»‰nh ", "") },
          ],
        },
        defaults: {
          code: body?.province?.includes("ThÃ nh phá»‘")
            ? generateCode(body.province?.replace("ThÃ nh phá»‘ ", ""))
            : generateCode(body.province?.replace("Tá»‰nh ", "")),
          value: body?.province?.includes("ThÃ nh phá»‘")
            ? body.province?.replace("ThÃ nh phá»‘ ", "")
            : body.province?.replace("Tá»‰nh ", ""),
        },
      });
      await db.Label.findOrCreate({
        where: {
          code: labelCode,
        },
        defaults: {
          code: labelCode,
          value: body.label,
        },
      });
      resolve({
        err: 0,
        msg: "Update post successfully",
      });
    } catch (error) {
      reject(error);
    }
  });

export const deletePostService = (postId) =>
  new Promise(async (resolve, reject) => {
    try {
      const response = await db.Post.destroy({
        where: {
          id: postId,
        },
      });
      resolve({
        err: response > 0 ? 0 : 1,
        msg: response > 0 ? "Delete post successfully" : "Delete post failed",
      });
    } catch (error) {
      reject(error);
    }
  });
