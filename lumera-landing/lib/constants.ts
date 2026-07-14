export const BRAND = {
  name: "LUMÉRA",
  company: "LUMÉRA LABS",
  slogan: "Beauty Begins Within.",
  tagline: "Reveal Your Natural Radiance.",
  email: "hello@lumera.com",
  phone: "02-1234-5678",
  address: "서울특별시 강남구 강남대로 324, 역삼디오슈페리움 2층 (모두의연구소 강남캠퍼스)",
  mapPlaceName: "모두의연구소 강남캠퍼스",
} as const;

export const NAV_LINKS = [
  { label: "Brand", href: "#brand" },
  { label: "Products", href: "#products" },
  { label: "Technology", href: "#technology" },
  { label: "Contact", href: "#contact" },
] as const;

export const BRAND_VALUES = [
  {
    title: "Research",
    description: "수많은 원료보다 검증된 원료를 선택합니다.",
  },
  {
    title: "Honesty",
    description: "과장된 광고보다 투명한 정보를 제공합니다.",
  },
  {
    title: "Sustainability",
    description: "환경을 고려한 패키지를 사용합니다.",
  },
  {
    title: "Elegance",
    description: "제품뿐 아니라 사용 경험까지 디자인합니다.",
  },
] as const;

export const PRODUCTS = [
  {
    id: "barrier-serum",
    name: "Barrier Serum",
    nameKo: "배리어 세럼",
    description: "피부 장벽을 강화하는 고농축 세럼",
    image: "/assets/product_barierserum.jpeg",
    ingredients: ["Ceramide", "Panthenol", "Niacinamide"],
    features: [
      "손상된 피부 장벽 회복",
      "수분 손실 방지",
      "민감성 피부에도 적합한 저자극 포뮬러",
    ],
    usage: "토너 후 2~3방울을 얼굴 전체에 부드럽게 펴 발라 흡수시켜 주세요.",
  },
  {
    id: "hydra-cream",
    name: "Hydra Cream",
    nameKo: "하이드라 크림",
    description: "깊은 보습과 탄력을 선사하는 크림",
    image: "/assets/product_hydracream.jpeg",
    ingredients: ["Hyaluronic Acid", "Ceramide", "Peptide Complex"],
    features: [
      "72시간 지속 보습",
      "피부 탄력 개선",
      "가벼운 텍스처로 끈적임 없이 흡수",
    ],
    usage: "세럼 후 적당량을 덜어 얼굴과 목에 마사지하듯 발라 주세요.",
  },
  {
    id: "recovery-ampoule",
    name: "Recovery Ampoule",
    nameKo: "리커버리 앰플",
    description: "집중 진정과 재생을 돕는 앰플",
    image: "/assets/product_recoveryample.jpeg",
    ingredients: ["Centella", "Panthenol", "Niacinamide"],
    features: [
      "자극받은 피부 즉각 진정",
      "피부 재생 촉진",
      "1회 사용 고농축 앰플 포뮬러",
    ],
    usage: "세럼 전 단계에서 앰플 1병 전체를 얼굴에 고르게 발라 흡수시켜 주세요.",
  },
] as const;

export const INGREDIENTS = [
  {
    name: "Ceramide",
    nameKo: "세라마이드",
    description:
      "피부 장벽을 구성하는 핵심 지질 성분으로, 수분 손실을 방지하고 피부를 보호합니다.",
    image: "/assets/ceramide.jpeg",
  },
  {
    name: "Hyaluronic Acid",
    nameKo: "히알루론산",
    description:
      "자신의 무게의 1,000배 수분을 흡수하는 보습 성분으로, 피부 깊숙이 수분을 공급합니다.",
    image: "/assets/Hyaluronic_acid.jpeg",
  },
  {
    name: "Panthenol",
    nameKo: "판테놀",
    description:
      "비타민 B5 유도체로 피부 진정과 재생을 촉진하며, 민감한 피부를 부드럽게 케어합니다.",
    image: "/assets/Panthenol_liquid.jpeg",
  },
] as const;
