import { business } from "./site";

export const authors = {
  "sridhar-sattiraju": {
    name: business.name,
    role: `${business.designation} | ARN ${business.arn}`,
    image: "/images/sridhar-square.jpg",
    avatar: "/images/sridhar-avatar.jpg",
  },
} as const;
