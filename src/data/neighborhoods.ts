/**
 * 69 bairros atendidos (68 páginas de bairro + Centro) — GERADO a partir de
 * /bairros/sitemap-bairros.xml (ao vivo).
 * Nomes extraídos do <title> de cada página; zonas seguem os agrupamentos do
 * llms.txt (Zona Sul / Barra e Jacarepaguá / Grande Tijuca / Grande Méier e Zona Norte).
 */

export interface Neighborhood {
  slug: string;
  name: string;
  zone: string;
}

export const NEIGHBORHOODS: Neighborhood[] = [
  { slug: 'abolicao', name: 'Abolição RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'alto-da-boa-vista', name: 'Alto da Boa Vista RJ Delivery', zone: 'Grande Tijuca' },
  { slug: 'andarai', name: 'Andaraí RJ Delivery', zone: 'Grande Tijuca' },
  { slug: 'anil', name: 'Anil RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'barra-da-tijuca', name: 'Barra da Tijuca RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'bonsucesso', name: 'Bonsucesso RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'botafogo', name: 'Botafogo RJ Delivery', zone: 'Zona Sul' },
  { slug: 'cachambi', name: 'Cachambi RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'camorim', name: 'Camorim RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'catete', name: 'Catete RJ Delivery', zone: 'Zona Sul' },
  { slug: 'cidade-de-deus', name: 'Cidade de Deus RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'copacabana', name: 'Copacabana RJ Delivery', zone: 'Zona Sul' },
  { slug: 'cosme-velho', name: 'Cosme Velho RJ Delivery', zone: 'Zona Sul' },
  { slug: 'curicica', name: 'Curicica RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'del-castilho', name: 'Del Castilho RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'encantado', name: 'Encantado RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'engenho-novo', name: 'Engenho Novo RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'engenho-de-dentro', name: 'Engenho de Dentro RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'estacio', name: 'Estácio RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'flamengo', name: 'Flamengo RJ Delivery', zone: 'Zona Sul' },
  { slug: 'freguesia-jacarepagua', name: 'Freguesia (Jacarepaguá) RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'gardenia-azul', name: 'Gardênia Azul RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'gloria', name: 'Glória RJ Delivery', zone: 'Zona Sul' },
  { slug: 'grajau', name: 'Grajaú RJ Delivery', zone: 'Grande Tijuca' },
  { slug: 'grumari', name: 'Grumari RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'gavea', name: 'Gávea RJ Delivery', zone: 'Zona Sul' },
  { slug: 'higienopolis', name: 'Higienópolis RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'humaita', name: 'Humaitá RJ Delivery', zone: 'Zona Sul' },
  { slug: 'inhauma', name: 'Inhaúma RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'ipanema', name: 'Ipanema RJ Delivery', zone: 'Zona Sul' },
  { slug: 'itanhanga', name: 'Itanhangá RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'jacarepagua', name: 'Jacarepaguá RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'jacare', name: 'Jacaré RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'jardim-botanico', name: 'Jardim Botânico RJ Delivery', zone: 'Zona Sul' },
  { slug: 'lagoa', name: 'Lagoa RJ Delivery', zone: 'Zona Sul' },
  { slug: 'laranjeiras', name: 'Laranjeiras RJ Delivery', zone: 'Zona Sul' },
  { slug: 'leblon', name: 'Leblon RJ Delivery', zone: 'Zona Sul' },
  { slug: 'leme', name: 'Leme RJ Delivery', zone: 'Zona Sul' },
  { slug: 'lins-de-vasconcelos', name: 'Lins de Vasconcelos RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'maracana', name: 'Maracanã RJ Delivery', zone: 'Grande Tijuca' },
  { slug: 'maria-da-graca', name: 'Maria da Graça RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'meier', name: 'Méier RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'pechincha', name: 'Pechincha RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'piedade', name: 'Piedade RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'pilares', name: 'Pilares RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'praca-seca', name: 'Praça Seca RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'praca-da-bandeira', name: 'Praça da Bandeira RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'quintino-bocaiuva', name: 'Quintino Bocaiúva RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'recreio-dos-bandeirantes', name: 'Recreio dos Bandeirantes RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'riachuelo', name: 'Riachuelo RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'rio-comprido', name: 'Rio Comprido RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'rocha', name: 'Rocha RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'rocinha', name: 'Rocinha RJ Delivery', zone: 'Zona Sul' },
  { slug: 'sampaio', name: 'Sampaio RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'sao-conrado', name: 'São Conrado RJ Delivery', zone: 'Zona Sul' },
  { slug: 'sao-cristovao', name: 'São Cristóvão RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'sao-francisco-xavier', name: 'São Francisco Xavier RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'tanque', name: 'Tanque RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'taquara', name: 'Taquara RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'tijuca', name: 'Tijuca RJ Delivery', zone: 'Grande Tijuca' },
  { slug: 'todos-os-santos', name: 'Todos os Santos RJ Delivery', zone: 'Grande Méier e Zona Norte' },
  { slug: 'urca', name: 'Urca RJ Delivery', zone: 'Zona Sul' },
  { slug: 'vargem-grande', name: 'Vargem Grande RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'vargem-pequena', name: 'Vargem Pequena RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'vidigal', name: 'Vidigal RJ Delivery', zone: 'Zona Sul' },
  { slug: 'vila-isabel', name: 'Vila Isabel RJ Delivery', zone: 'Grande Tijuca' },
  { slug: 'vila-valqueire', name: 'Vila Valqueire RJ Delivery', zone: 'Barra e Jacarepaguá' },
  { slug: 'agua-santa', name: 'Água Santa RJ Delivery', zone: 'Grande Méier e Zona Norte' },
];

export const NEIGHBORHOOD_COUNT = NEIGHBORHOODS.length;
