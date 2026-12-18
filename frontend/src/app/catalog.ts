import catalogData from "./catalog-data.json";

export const categories = [
  {
    id: "munecos",
    name: "Muñecos navideños",
    description: "Papá Noel, renos y personajes de tela cosidos a mano.",
    image: "imagenes/santa.webp",
  },
  {
    id: "accesorios",
    name: "Accesorios navideños",
    description: "Colgantes, coronas y otros detalles hechos a mano.",
    image: "imagenes/colgantes.webp",
  },
] as const;

export const promotions = {
  id: "promociones",
  name: "Promociones",
  description: "Combos de piezas artesanales para decorar o regalar.",
} as const;

export const catalogSections = [...categories, promotions];
export type CatalogSectionId = (typeof catalogSections)[number]["id"];

export interface Product {
  id: string;
  category: CatalogSectionId;
  name: string;
  description: string;
  detail: string;
  price: number;
  regularPrice?: number;
  image: string;
}

const catalogProducts = catalogData.products as Product[];
const comboProduct = catalogProducts.find(
  (product) => product.id === "trio-navidad"
)!;
const comboIds = ["santa", "reno", "nieve"];

export const seasonalCombo: Product = {
  ...comboProduct,
  regularPrice: catalogProducts
    .filter((product) => comboIds.includes(product.id))
    .reduce((total, product) => total + product.price, 0),
};

export const products = catalogProducts.map((product) =>
  product.id === seasonalCombo.id ? seasonalCombo : product
);

export const storeSettings = { sampleCatalog: catalogData.sampleCatalog };
