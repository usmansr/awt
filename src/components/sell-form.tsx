import { useState } from "react";

import { ListingCard, type ListingCardData } from "@/components/listing-card";
import { categories, type Condition } from "@/lib/mock-data";
import { CONDITION_LABELS } from "@/lib/utils";
 
const [categoryId, setCategoryId] = useState(categories[0].id);
const [drafts, setDrafts] = useState<ListingCardData[]>([]);
 
const preview: ListingCardData = {
  id: "preview",
  title: title || "Your item title",
  price,
  condition,
  imageUrl: null,
  featured: false,
  category: categories.find((c) => c.id === categoryId) ?? categories[0],
};