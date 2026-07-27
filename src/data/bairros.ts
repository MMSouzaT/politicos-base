// Bairros oficiais de Lauro de Freitas/BA, definidos pela Lei Municipal 1.596/2015.
// A posição (x, y) é esquemática — um layout aproximado em grade para o mapa
// clicável, não uma projeção geográfica real (não há polígonos oficiais públicos).
export type Bairro = {
  slug: string;
  nome: string;
  x: number; // 0–100, posição horizontal no mapa esquemático
  y: number; // 0–100, posição vertical no mapa esquemático
};

export const bairros: Bairro[] = [
  { slug: "centro", nome: "Centro", x: 46, y: 52 },
  { slug: "ipitanga", nome: "Ipitanga", x: 58, y: 60 },
  { slug: "vila-praiana", nome: "Vila Praiana", x: 78, y: 30 },
  { slug: "vilas-do-atlantico", nome: "Vilas do Atlântico", x: 82, y: 46 },
  { slug: "aracui", nome: "Aracuí", x: 70, y: 18 },
  { slug: "pitangueiras", nome: "Pitangueiras", x: 62, y: 24 },
  { slug: "buraquinho", nome: "Buraquinho", x: 66, y: 40 },
  { slug: "recreio-ipitanga", nome: "Recreio Ipitanga", x: 52, y: 62 },
  { slug: "itinga", nome: "Itinga", x: 36, y: 44 },
  { slug: "portao", nome: "Portão", x: 30, y: 58 },
  { slug: "caixa-dagua", nome: "Caixa D'Água", x: 40, y: 66 },
  { slug: "caji", nome: "Caji", x: 22, y: 68 },
  { slug: "vida-nova", nome: "Vida Nova", x: 34, y: 32 },
  { slug: "quingoma", nome: "Quingoma", x: 14, y: 80 },
  { slug: "parque-sao-paulo", nome: "Parque São Paulo", x: 48, y: 36 },
  { slug: "capelao", nome: "Capelão", x: 24, y: 42 },
  { slug: "jambeiro", nome: "Jambeiro", x: 18, y: 54 },
  { slug: "areia-branca", nome: "Areia Branca", x: 56, y: 20 },
  { slug: "barro-duro", nome: "Barro Duro", x: 12, y: 30 },
];
