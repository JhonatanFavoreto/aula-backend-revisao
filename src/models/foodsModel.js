import prisma from "../utils/prismaClient.js";

export const create = async (data) => {
  return await prisma.food.create({ data });
};

export const findAll = async (filters = {}) => {
  const { name, description, category, price, available } = filters;
  const where = {};

  if (name) where.name = { contains: name, mode: 'insensitive' };
  if (description) where.description = { contains: description, mode: 'insensitive' };
  if (category) where.category = { contains: category, mode: 'insensitive' };

  if (price !== undefined && price !== null && price !== '') {
    where.price = parseFloat(price);
  }

  if (available !== undefined) {
    where.available = available === 'true' || available === true;
  }

  return await prisma.food.findMany({
    where,
    orderBy: { createdAt: "asc" },
  });
};

export const findById = async (id) => {
  return await prisma.food.findUnique({
    where: { id: parseInt(id) },
  });
};

export const update = async (id, data) => {
  return await prisma.food.update({
    where: { id: parseInt(id) },
    data,
  });
};

export const remove = async (id) => {
  return await prisma.food.delete({
    where: { id: parseInt(id) },
  });
};

export const findByName = async (name) => {
  return await prisma.food.findMany({
    where: { name: { contains: name, mode: "insensitive" } },
  });
};

export const findByCategory = async (category) => {
  return await prisma.food.findMany({
    where: { category: { contains: category, mode: "insensitive" } },
  });
};

export const findAvailable = async (isAvailable) => {
  return await prisma.food.findMany({
    where: { available: isAvailable },
    orderBy: { createdAt: 'asc' },
  });
};

export const listPrice = async (minPrice, maxPrice) => {
  const where = {};
  if (minPrice !== undefined && minPrice !== null && minPrice !== '') {
    where.price = { gte: parseFloat(minPrice) };
  }
  if (maxPrice !== undefined && maxPrice !== null && maxPrice !== '') {
    where.price = where.price
      ? { ...where.price, lte: parseFloat(maxPrice) }
      : { lte: parseFloat(maxPrice) };
  }

  return await prisma.food.findMany({
    where,
    orderBy: { price: "asc" },
  });
};