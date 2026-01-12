// import { Prisma } from "@prisma/client";

// // 1. Helper để chuyển đổi Type Date -> String (cho Frontend)
// // Logic: Duyệt qua các key, nếu là Date -> String, nếu là BigInt -> Number
// type FormatSafe<T> = {
//   [K in keyof T]: T[K] extends Date
//     ? string
//     : T[K] extends Date | null
//     ? string | null
//     : T[K] extends bigint
//     ? number
//     : T[K] extends bigint | null
//     ? number | null
//     : T[K] extends (infer U)[]
//     ? FormatSafe<U>[]
//     : T[K] extends object
//     ? FormatSafe<T[K]>
//     : T[K];
// };

// // 2. Định nghĩa các Type Full Relation (Bao gồm cả quan hệ)
// // Ví dụ: Lấy Product kèm cả Brand, Category và Variants
// const productWithRelations = Prisma.validator<Prisma.ProductDefaultArgs>()({
//   include: {
//     brand: true,
//     category: true,
//     variants: true,
//   },
// });

// // Type Backend (Nguyên gốc)
// export type ProductWithRelations = Prisma.ProductGetPayload<
//   typeof productWithRelations
// >;

// // Type Frontend (Safe)
// export type SafeProduct = FormatSafe<ProductWithRelations>;

// // 3. Ví dụ cho Order
// const orderWithItems = Prisma.validator<Prisma.OrderDefaultArgs>()({
//   include: {
//     items: {
//       include: {
//         product: true,
//       },
//     },
//   },
// });

// export type OrderWithDetail = Prisma.OrderGetPayload<typeof orderWithItems>;
// export type SafeOrder = FormatSafe<OrderWithDetail>;
