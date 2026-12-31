export type Gender = "Femme" | "Homme" | "Mixte";

export type Product = {
  id: string; // nom du fichier photo : public/perfumes/<id>.jpg
  brand: string;
  name: string;
  family: string;
  format: string;
  gender: Gender;
  price: number; // en FCFA, à ajuster
  image?: string;
};

const p = (id: string, brand: string, name: string, family: string, format: string, gender: Gender, price: number, image?: string): Product =>
  ({ id, brand, name, family, format, gender, price, image });

export const products: Product[] = [
  p("chanel-n5", "Chanel", "N°5", "Floral aldéhydé", "Eau de parfum 100 ml", "Femme", 105000, "01.jpg"),
  p("bleu-de-chanel", "Chanel", "Bleu de Chanel", "Boisé aromatique", "Eau de parfum 100 ml", "Homme", 95000, "03.jpg"),
  p("coco-mademoiselle", "Chanel", "Coco Mademoiselle", "Ambré floral", "Eau de parfum 100 ml", "Femme", 100000, "04.jpg"),
  p("coco-noir", "Chanel", "Coco Noir", "Ambré boisé", "Eau de parfum 100 ml", "Femme", 110000, "02.jpg"),
  p("dior-sauvage", "Dior", "Sauvage", "Fougère aromatique", "Eau de parfum 100 ml", "Homme", 85000),
  p("la-vie-est-belle", "Lancôme", "La Vie est Belle", "Floral gourmand", "Eau de parfum 75 ml", "Femme", 70000),
  p("ysl-libre", "Yves Saint Laurent", "Libre Le Parfum", "Floral ambré", "Le parfum 90 ml", "Femme", 95000),
  p("jpg-scandal", "Jean Paul Gaultier", "Scandal Le Parfum", "Ambré gourmand", "Eau de parfum 80 ml", "Femme", 80000),
  p("guerlain-cuir-beluga", "Guerlain", "Cuir Béluga", "Cuir ambré", "Eau de parfum 100 ml", "Mixte", 190000),
  p("sucre-imperial", "Extrait de parfum", "Sucre Impérial", "Gourmand", "Extrait de parfum", "Mixte", 45000),
  p("marc-jacobs-daisy", "Marc Jacobs", "Daisy", "Floral frais", "Eau de toilette 100 ml", "Femme", 65000),
  p("dg-the-one", "Dolce & Gabbana", "The One", "Floral ambré", "Eau de parfum 75 ml", "Femme", 65000),
  p("dg-imperatrice", "Dolce & Gabbana", "3 L’Impératrice", "Floral fruité", "Eau de toilette 100 ml", "Femme", 40000),
  p("scandale-femme", "Parfum en flacon", "Scandale Femme", "Floral gourmand", "Petit flacon", "Femme", 5000),
  p("n5-eau-premiere", "Perfume Paris", "N°5 Eau Première", "Floral", "Flacon", "Femme", 15000),
];
