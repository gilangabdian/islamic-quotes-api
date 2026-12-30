import { z } from '../utils/zod.js';

export const PaginationMetaSchema = z
  .object({
    page: z.number().int().min(1).openapi({ example: 1 }),
    limit: z.number().int().min(1).openapi({ example: 10 }),
    total: z.number().int().min(0).openapi({ example: 137 }),
    total_pages: z.number().int().min(0).openapi({ example: 14 }),
    has_next: z.boolean().openapi({ example: true }),
    has_prev: z.boolean().openapi({ example: false }),
  })
  .openapi('PaginationMeta');

export const DatasetMetaSchema = z
  .object({
    dataset_version: z.string().openapi({ example: '1.0.0' }),
  })
  .openapi('DatasetMeta');

export const PaginatedMetaSchema = DatasetMetaSchema.extend({
  pagination: PaginationMetaSchema,
}).openapi('PaginatedMeta');

export const DailyMetaSchema = DatasetMetaSchema.extend({
  date: z.string().openapi({ example: '2026-12-09' }),
}).openapi('DailyMeta');

export const ErrorDetailSchema = z
  .object({
    code: z.string().openapi({ example: 'VALIDATION_ERROR' }),
    message: z
      .string()
      .openapi({ example: 'Validation failed. Please review the highlighted fields.' }),
    details: z
      .record(z.string(), z.unknown())
      .nullable()
      .openapi({ example: { mood: 'Invalid mood value' } }),
  })
  .openapi('ErrorDetail');

export const ErrorResponseSchema = z
  .object({
    error: ErrorDetailSchema,
  })
  .openapi('ErrorResponse');

export function createSuccessResponseSchema<
  TData extends z.ZodType,
  TMeta extends z.ZodType = z.ZodNullable<typeof DatasetMetaSchema>,
>(dataSchema: TData, metaSchema?: TMeta) {
  return z.object({
    data: dataSchema,
    meta: metaSchema ?? DatasetMetaSchema.nullable(),
  });
}

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
