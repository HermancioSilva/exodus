export interface DummyImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
}

export const dummyImages: DummyImage[] = [
  {
    id: "img-1",
    url: "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png",
    alt: "Essence Mascara Lash Princess",
    caption: "Produto em Destaque - Cosmética",
  },
  {
    id: "img-2",
    url: "https://cdn.dummyjson.com/products/images/fragrances/Calvin%20Klein%20CK%20One/1.png",
    alt: "Calvin Klein CK One",
    caption: "Fragrâncias & Perfumes",
  },
  {
    id: "img-3",
    url: "https://cdn.dummyjson.com/products/images/furniture/Annibale%20Colombo%20Bed/1.png",
    alt: "Annibale Colombo Bed",
    caption: "Mobiliário e Design",
  },
  {
    id: "img-4",
    url: "https://cdn.dummyjson.com/products/images/groceries/Apple/1.png",
    alt: "Fresh Red Apple",
    caption: "Produtos Frescos",
  },
];