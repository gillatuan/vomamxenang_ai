import { saveContent } from '../content/content-alias';
import { catalogProductType } from '../category/catalog-categories';
import { BadRequestException, Injectable } from '@nestjs/common';
import type { Product } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

function publicPricing<T extends Pick<Product, 'condition' | 'priceMin' | 'priceMax'>>(product: T): T {
  return product.condition === 'USED' ? product : { ...product, priceMin: null, priceMax: null };
}

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(filters: { condition?: string; categoryId?: string; q?: string; sort?: string; brand?: string; size?: string; tireType?: string; rimType?: string; minPrice?: number; maxPrice?: number }) {
    const { condition, categoryId, q, sort, brand, size, tireType, rimType, minPrice, maxPrice } = filters;
    const fallbackType = categoryId ? catalogProductType(categoryId) : undefined;
    // Include legacy unassigned products without rewriting their category IDs.
    // AND keeps category grouping separate from the text-search OR clauses.
    const categoryFilter = fallbackType
      ? { AND: [{ OR: [{ categoryId }, { categoryId: null, type: fallbackType }] }] }
      : categoryId ? { categoryId } : {};
    const priceRangeFilter = minPrice != null || maxPrice != null ? {
      OR: [
        { condition: 'USED', priceMin: { ...(maxPrice != null ? { lte: maxPrice } : { not: null }) },
          priceMax: { ...(minPrice != null ? { gte: minPrice } : { not: null }) } },
        { OR: [
          { condition: null },
          { condition: { not: 'USED' } },
          { priceMin: null, priceMax: null },
        ], sellingPrice: {
          not: null,
          ...(minPrice != null ? { gte: minPrice } : {}),
          ...(maxPrice != null ? { lte: maxPrice } : {}),
        } },
      ],
    } : null;
    const where = {
      status: 'PUBLISHED' as const,
      ...(condition ? { condition } : {}),
      ...categoryFilter,
      ...(brand ? { brand } : {}),
      ...(size ? { size } : {}),
      ...(tireType ? { tireType } : {}),
      ...(rimType ? { rimType } : {}),
      ...(priceRangeFilter ? { AND: [...(fallbackType ? [{ OR: [{ categoryId }, { categoryId: null, type: fallbackType }] }] : []), priceRangeFilter] } : {}),
      ...(q ? { OR: [
        { name: { contains: q, mode: 'insensitive' as const } },
        { sku: { contains: q, mode: 'insensitive' as const } },
        { brand: { contains: q, mode: 'insensitive' as const } },
        { size: { contains: q, mode: 'insensitive' as const } },
      ] } : {}),
    };
    const products = (await this.prisma.product.findMany({
      where,
      orderBy: sort === 'name' ? { name: 'asc' } : { createdAt: 'desc' },
      // Public catalog responses must never disclose purchase cost.
      select: { id: true, sku: true, type: true, name: true, categoryId: true, category: { select: { id: true, name: true } }, size: true, brand: true, tireType: true, rimType: true, condition: true, sellingPrice: true, priceMin: true, priceMax: true, minStock: true, maxStock: true, imageUrl: true, galleryImageUrls: true, shortDescription: true, description: true, highlights: true, specifications: true, applications: true, slug: true, aliases: true, seo: true, tags: true, createdAt: true, stocks: { select: { quantity: true } } },
    })).map(publicPricing);
    if (sort === 'price-asc' || sort === 'price-desc') {
      const value = (item: (typeof products)[number]) =>
        sort === 'price-asc' ? (item.priceMin ?? item.sellingPrice) : (item.priceMax ?? item.sellingPrice);
      return products.sort((left, right) => {
        const a = value(left), b = value(right);
        if (a == null) return b == null ? 0 : 1;
        if (b == null) return -1;
        return sort === 'price-asc' ? a - b : b - a;
      });
    }
    return products;
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findFirst({
      where: { status: 'PUBLISHED', OR: [{ id }, { slug: id }, { aliases: { has: id } }] },
      select: {
        id: true, sku: true, type: true, name: true, size: true, brand: true, tireType: true, rimType: true, condition: true, sellingPrice: true, priceMin: true, priceMax: true, minStock: true, maxStock: true, imageUrl: true, galleryImageUrls: true, shortDescription: true, description: true, highlights: true, specifications: true, applications: true, slug: true, aliases: true, seo: true, tags: true, createdAt: true,
        stocks: { select: { quantity: true } },
        productComments: {
          include: { user: { select: { id: true, email: true } } },
        },
        favouriteProducts: true,
      },
    });
    return product && publicPricing(product);
  }

  async featuredReviews() {
    const comments = await this.prisma.productComment.findMany({
      where: { rating: { not: null } },
      orderBy: { createdAt: 'desc' },
      take: 6,
      select: {
        id: true,
        content: true,
        rating: true,
        createdAt: true,
        product: { select: { id: true, name: true } },
        user: { select: { email: true } },
      },
    });
    return comments.map(({ user, ...comment }) => ({
      ...comment,
      reviewerName: `Khách hàng ${user.email.slice(0, 1).toUpperCase()}.`,
    }));
  }

  async findOneAdmin(id: string) { return this.prisma.product.findUnique({ where: { id } }); }

  private validatePriceRange(input: any) {
    const hasMin = input.priceMin != null;
    const hasMax = input.priceMax != null;
    if (hasMin !== hasMax) throw new BadRequestException('Giá tối thiểu và tối đa phải được nhập cùng nhau.');
    if (hasMin && (!Number.isFinite(input.priceMin) || !Number.isFinite(input.priceMax) ||
      input.priceMin <= 0 || input.priceMax < input.priceMin)) {
      throw new BadRequestException('Khoảng giá không hợp lệ: giá tối thiểu phải lớn hơn 0 và không lớn hơn giá tối đa.');
    }
  }

  private preparePricing(data: any, current: Product | null) {
    const condition = data.condition !== undefined ? data.condition : current?.condition;
    if ('priceMin' in data || 'priceMax' in data) {
      if (!('priceMin' in data) || !('priceMax' in data)) {
        throw new BadRequestException('Cần gửi đủ giá tối thiểu và tối đa.');
      }
      this.validatePriceRange(data);
      if (data.priceMin != null && condition !== 'USED') {
        throw new BadRequestException('Chỉ sản phẩm cũ mới được áp dụng khoảng giá.');
      }
    }
    if (condition !== 'USED' && (current?.priceMin != null || current?.priceMax != null)) {
      data.priceMin = null;
      data.priceMax = null;
    }
    if (condition === 'USED' && (data.priceMin !== undefined ? data.priceMin : current?.priceMin) != null) {
      data.sellingPrice = null;
    }
    if (current?.tags.includes('PRICE_REFERENCE_2026') &&
        typeof data.sellingPrice === 'number' && Number.isFinite(data.sellingPrice) &&
        data.sellingPrice > 0 && data.sellingPrice !== current.sellingPrice) {
      data.tags = (data.tags ?? current.tags).filter((tag: string) => tag !== 'PRICE_REFERENCE_2026');
    }
  }

  async create(data: any) {
    return saveContent(this.prisma, 'product', data, undefined, (input, current) => this.preparePricing(input, current));
  }

  async update(id: string, data: any) {
    return saveContent(this.prisma, 'product', data, id, (input, current) => this.preparePricing(input, current));
  }

  async remove(id: string) {
    return this.prisma.product.delete({ where: { id } });
  }

  async addComment(productId: string, userId: string, content: string, rating?: number) {
  return (this.prisma as any).productComment.create({ data: { productId, userId, content, rating } });
  }

  async toggleFavourite(productId: string, userId: string) {
    const existing = await (this.prisma as any).favouriteProduct.findUnique({ where: { productId_userId: { productId, userId } } });
    if (existing) {
      await (this.prisma as any).favouriteProduct.delete({ where: { id: existing.id } });
      return { removed: true };
    }
    const fav = await (this.prisma as any).favouriteProduct.create({ data: { productId, userId } });
    return { added: true, id: fav.id };
  }
}
