import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, Product } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

export interface ProductResponse {
  id: string;
  title: string;
  description: string | null;
  price: string;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

function mapProduct(product: Product): ProductResponse {
  return {
    id: product.id,
    title: product.title,
    description: product.description,
    price: product.price.toString(),
    imageUrl: product.imageUrl,
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<ProductResponse[]> {
    const products = await this.prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return products.map(mapProduct);
  }

  async create(dto: CreateProductDto): Promise<ProductResponse> {
    const created = await this.prisma.product.create({
      data: {
        title: dto.title,
        description: dto.description?.trim() ? dto.description.trim() : null,
        imageUrl: dto.imageUrl?.trim() ? dto.imageUrl.trim() : null,
        price: new Prisma.Decimal(dto.price),
      },
    });
    return mapProduct(created);
  }

  async update(id: string, dto: UpdateProductDto): Promise<ProductResponse> {
    const existing = await this.prisma.product.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Product not found');
    }

    const data: Prisma.ProductUpdateInput = {};

    if (dto.title !== undefined) data.title = dto.title;
    if (dto.description !== undefined) {
      data.description = dto.description.trim() ? dto.description.trim() : null;
    }
    if (dto.imageUrl !== undefined) {
      data.imageUrl = dto.imageUrl.trim() ? dto.imageUrl.trim() : null;
    }
    if (dto.price !== undefined) data.price = new Prisma.Decimal(dto.price);

    const updated = await this.prisma.product.update({
      where: { id },
      data,
    });

    return mapProduct(updated);
  }
}
