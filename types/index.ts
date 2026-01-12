// Enums
export type PostStatus = "PUBLISHED" | "DRAFT" | "ARCHIVED";
export type ProductStatus = "DRAFT" | "ACTIVE" | "ARCHIVED";
export type ProductType = "SIMPLE" | "VARIABLE";
export type ReviewStatus = "PENDING" | "APPROVED" | "HIDDEN";
export type UserRole = "ADMIN" | "EDITOR";
export type DiscountType = "PERCENT" | "FIXED";
export type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPING"
  | "DELIVERED"
  | "CANCELLED"
  | "RETURNED";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

// ==========================================
// System & Audit
// ==========================================

export type AuditLogProps = {
  id: string;
  action: string;
  entityId: string | null;
  entityType: string;
  details: string | null; // JSON string
  ipAddress: string | null;
  userAgent: string | null;
  userId: string;
  createdAt: string; // ISO Date string
  // Relation (Optional)
  user?: any; // Thay bằng UserProps nếu cần hiển thị info user
};

export type SystemSettingProps = {
  id: string;
  key: string;
  value: string | null;
  group: string;
  isPublic: boolean;
};

// ==========================================
// CMS (Blog & Pages)
// ==========================================

export type PostCategoryProps = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TagProps = {
  id: string;
  name: string;
  slug: string;
};

export type PostProps = {
  id: string;
  title: string;
  slug: string;
  thumbnail: string | undefined;
  excerpt: string | number;
  content: string; // HTML LongText
  status: PostStatus;
  viewCount: number;
  categoryId: string | null;
  authorId: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  // Relations
  category?: PostCategoryProps | null;
  tags?: TagProps[];
  author?: any; // UserProps
};

export type PageProps = {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  isActive: boolean;
  metaTitle: string | null;
  metaDesc: string | null;
  createdAt: string;
  updatedAt: string;
};

// ==========================================
// E-Commerce (Bán hàng)
// ==========================================

export type BrandProps = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  description: string | null;
};

export type AttributeProps = {
  id: string;
  name: string;
  code: string;
  values?: AttributeValueProps[]; // Relation
};

export type AttributeValueProps = {
  id: string;
  value: string;
  valueCode: string | null;
  attributeId: string;
};

export type ProductCategoryProps = {
  id: string;
  title: string;
  slug: string;
  _count: any;
  image: string | null;
  description: string | null;
};

export type AttributesValueProps = {
  id: string;
  value: string;
  attributeId: string;
  createdAt: Date;
  updatedAt: Date;
  valueCode: string;
};

export type AttributesProps = {
  id: string;
  name: string;
  code: string;
  createdAt: Date;
  updatedAt: Date;
  values: AttributesValueProps[];
};

export type ProductProps = {
  id: string;
  name: string;
  slug: string;
  sku: string | null;
  price: number;
  salePrice: number | null;
  stock: number;
  image: string;
  gallery: string | null; // JSON String hoặc CSV
  description: string | null;
  shortDesc: string;
  status: ProductStatus;
  type: ProductType;
  brandId: string | null;
  categoryId: string | null;
  selectedAttributes: string | null; // JSON String
  createdAt: string;
  updatedAt: string;
  attributes: AttributesProps[];
  // Relations
  brand?: BrandProps | null;
  category?: ProductCategoryProps | null;
  variants: ProductVariantProps[];
};

export type ProductVariantProps = {
  id: string;
  sku: string | null;
  price: number;
  salePrice: number | null;
  stock: number;
  image: string | null;
  options: string; // JSON String: { "Color": "Red", "Size": "M" }
  name: string | null;
  productId: string;
};

export type ReviewProps = {
  id: string;
  rating: number;
  comment: string | undefined;
  status: ReviewStatus;
  userId: string | null;
  guestName: string | null;
  createdAt: string;
  // Relation
  user?: any; // UserProps
  product?: ProductProps;
};

export type ParentCommentProps = {
  user: UserProps;
  guestName: string;
};

export type CommentProps = {
  id: string;
  user: UserProps;
  guestEmail: string;
  guestName: string;
  product: ProductProps;
  parent: ParentCommentProps;
  content: string;
  createdAt: string;
  status: string;
};

export type CouponProps = {
  id: string;
  code: string;
  type: DiscountType;
  value: number;
  startDate: string;
  endDate: string;
  usageLimit: number | null;
  usedCount: number;
  minOrderValue: number;
  isActive: boolean;
};

// ==========================================
// Order (Đơn hàng)
// ==========================================

export type OrderProps = {
  id: string;
  code: string;
  userId: string | null;
  customerName: string;
  customerPhone: string;
  customerEmail: string | null;
  shippingAddress: string;
  note: string | null;
  totalAmount: number;
  shippingFee: number;
  discountAmount: number;
  finalAmount: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  carrier: string | null;
  trackingCode: string | null;
  taxId: string | null;
  companyName: string | null;
  invoiceNumber: string | null;
  invoiceDate: string | null;
  createdAt: string;
  updatedAt: string;
  _count: any;
  // Relations
  items: OrderItemProps[];
};

export type OrderItemProps = {
  id: string;
  orderId: string;
  productId: string;
  variantId: string | null;
  productName: string;
  price: number;
  quantity: number;
  // Relation
  product?: ProductProps;
  variant?: ProductVariantProps | null;
};

// ==========================================
// Media & Utilities (Menu, Slider...)
// ==========================================

export type MenuItemProps = {
  id: string;
  title: string;
  url: string;
  target: string;
  order: number;
  parentId: string | null;
  children?: MenuItemProps[]; // Đệ quy
};

export type MenuProps = {
  id: string;
  title: string;
  slug: string;
  items?: MenuItemProps[];
};

// ==============================================================================================================================

export type SliderItemProps = {
  id: string;
  title: string | null;
  image: string;
  mobileImage: string | null;
  link: string | null;
  description: string | null;
  order: number;
};

export type SliderProps = {
  id: string;
  title: string;
  code: string;
  items?: SliderItemProps[];
};

export type FooterProps = {
  footer_col1_title: string;
  footer_desc: string;
  footer_col2_title: string;
  footer_col2_menu: string;
  footer_col3_title: string;
  footer_col3_menu: string;
  footer_show_social: string;
  footer_show_newsletter: string;
  footer_copyright: string;
};

export type SeoGeneralProps = {
  seo_title_template: string;
  seo_description: string;
  seo_keywords: string;
  seo_og_image: string;
  seo_noindex: string; // Lập chỉ mục (Indexing)
  verification_google: string;
  verification_bing: string; //     Bing Webmaster Tools
  scripts_header: string;
  scripts_body: string;
};

export type SeoFilesProps = {
  seo_robots_txt: string;
};

export type SeoRedirectProps = {
  id: string;
  source: string;
  destination: string;
  type: number;
  isActive: number;
  createdAt: Date;
  updatedAt: Date;
};

export type PartnersProps = {
  name?: string;
  website?: string;
  logo_url?: string;
};

export type BranchesProps = {
  name?: string;
  address?: string;
  phone?: string;
};

export type BrandsProps = {
  id: string;
  name?: string;
  slug: string;
  _count: any;
  createdAt: string;
  updatedAt: string;
  description: string;
  image: string;
};

export type GeneralSettingsProps = {
  site_name: string;
  tax_id: string;
  representative: string;
  founding_date: string;
  site_slogan: string;
  site_logo: string;
  site_logo_footer: string;
  site_favicon: string;
  site_og_image: string;
  hotline: string;
  hotline_2: string;
  zalo_number: string;
  contact_email: string;
  contact_email_2: string;
  fax: string;
  work_hours_mon_fri: string;
  work_hours_weekend: string;
  address: string;
  google_maps: string;
  branches_list: string;
  social_facebook: string;
  social_messenger: string;
  social_zalo: string;
  social_whatsapp: string;
  social_telegram: string;
  social_youtube: string;
  social_tiktok: string;
  social_instagram: string;
  social_linkedin: string;
  social_twitter: string;
  social_pinterest: string;
  partners_list: string;
};

export type UserProps = {
  id: string;
  username: string;
  email: string;
  password: string;
  name?: string;
  avatar?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  // storageLimit: BigInt;
};

export interface AuthStateProps {
  errors?: {
    username?: string[];
    password?: string[];
    general?: string[];
  };
  message?: string | null;
}

export type TestimonialProps = {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
  isActive: number;
  order: number;
  createdAt: Date;
  updatedAt: Date;
};

export type AboutFormProps = {
  page_about_content: string;
  page_about_banner: string;
  page_about_title: string;
  page_about_intro: string;
  page_about_mission: string;
  page_about_vision: string;
  page_about_value_1: string;
  page_about_value_desc_1: string;
  page_about_value_2: string;
  page_about_value_desc_2: string;
  page_about_value_3: string;
  page_about_value_desc_3: string;
  page_about_seo_title: string;
  page_about_seo_desc: string;
};

export type ContactFormProps = {
  page_contact_content: string;
  page_contact_banner: string;
  page_contact_title: string;
  page_contact_sub: string;
  page_contact_map: string;
  page_contact_seo_title: string;
  page_contact_seo_desc: string;
};

export type PolicyFormProps = {
  policy_privacy: string;
  policy_terms: string;
  policy_shipping: string;
  policy_refund: string;
  policy_payment: string;
};

export type TagManagerProps = {
  id: string;
  name: string;
  slug: string;
  _count?: any;
};

export type CategoryManagerProps = {
  id: string;
  title: string;
  slug: string;
  description: string;
  _count: any;
};

export type FlashSaleProps = {
  id: string;
  _count: any;
  name: string;
  startTime: Date;
  endTime: Date;
  isActive: boolean;
};

export type FlashSaleDetail = {
  id: string;
  _count: any;
  name: string;
  startTime: Date;
  endTime: Date;
  isActive: boolean;
  items: ProductProps[];
};
