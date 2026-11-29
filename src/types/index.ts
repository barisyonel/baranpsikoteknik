export type VerificationFlag = {
  needsVerification: boolean;
  verificationNote?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export type ServiceCategory = "surucu" | "ozel-durum" | "destek";

export type ServiceIcon =
  | "brain"
  | "graduation"
  | "truck"
  | "bus"
  | "school"
  | "forklift"
  | "repeat"
  | "license"
  | "chat";

export type ServiceItem = {
  slug: string;
  title: string;
  /** Kartlarda ve menüde kullanılan kısa ad */
  shortTitle: string;
  category: ServiceCategory;
  icon: ServiceIcon;
  shortDescription: string;
  description: string;
  illustration: string;
  accent: "mint" | "peach" | "lavender" | "sage";
  /** Bu hizmetin kimleri kapsadığı */
  audience: string[];
  /** Değerlendirmede öne çıkan alanlar */
  measures: string[];
  /** Bu hizmete özel akış */
  steps: { title: string; text: string }[];
  /** Yanınızda getirmeniz önerilenler — işletme onayı bekler */
  documents: string[];
  faqs: { id: string; question: string; answer: string }[];
  /** Kaynak: Instagram paylaşımı vb. — iç not, sitede gösterilmez */
  source?: string;
  needsVerification?: boolean;
  verificationNote?: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  needsVerification?: boolean;
  verificationNote?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  updatedAt?: string;
  category: string;
  readingMinutes: number;
  illustration: string;
  seoTitle: string;
  seoDescription: string;
};

export type ProcessStep = {
  id: string;
  number: string;
  title: string;
  description: string;
  illustration: string;
};

export type SkillItem = {
  id: string;
  title: string;
  description: string;
  illustration: string;
};

export type AudienceItem = {
  id: string;
  title: string;
  description: string;
  illustration: string;
  accent: "mint" | "peach" | "lavender" | "sage" | "white";
  span?: "normal" | "wide" | "tall";
};
