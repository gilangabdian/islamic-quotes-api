import type { Response } from 'express';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface DatasetMeta {
  dataset_version: string;
}

export interface PaginatedMeta extends DatasetMeta {
  pagination: PaginationMeta;
}

export interface SuccessEnvelope<TData, TMeta = Record<string, unknown> | null> {
  data: TData;
  meta: TMeta;
}

export function buildPaginationMeta(page: number, limit: number, total: number): PaginationMeta {
  const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

  return {
    page,
    limit,
    total,
    total_pages: totalPages,
    has_next: totalPages > 0 && page < totalPages,
    has_prev: page > 1 && totalPages > 0,
  };
}

export function sendSuccess<TData, TMeta = Record<string, unknown> | null>(
  res: Response,
  data: TData,
  meta: TMeta = null as TMeta,
  statusCode = 200,
): Response<SuccessEnvelope<TData, TMeta>> {
  return res.status(statusCode).json({
    data,
    meta,
  });
}
