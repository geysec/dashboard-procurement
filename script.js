// ═══════════════ DADOS BASE ═══════════════
Chart.register(ChartDataLabels);
let allData = [
  {pedido:"AD_1261",mes:"Jan",cc:"FeR",fornecedor:"Abramus",mat:"ADM",full:0,desc:0,save:0,sla:0,status:"Em andamento",tipo:"AD"},
  {pedido:"AD_12262",mes:"Jan",cc:"Call Center",fornecedor:"Vivo",mat:"ADM",full:0,desc:0,save:0,sla:3,status:"Concluído",tipo:"AD"},
  {pedido:"PC_1267",mes:"Jan",cc:"FeR",fornecedor:"Mercado Livre",mat:"ADM",full:119.97,desc:119.97,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_1268",mes:"Jan",cc:"FeR",fornecedor:"Mercado Livre",mat:"ADM",full:119.97,desc:119.97,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_1269",mes:"Jan",cc:"Compras",fornecedor:"Kabum",mat:"Informática",full:470.58,desc:435.31,save:35.27,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_12610",mes:"Jan",cc:"Compras",fornecedor:"6L",mat:"Insumo",full:451.8,desc:451.8,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_12611",mes:"Jan",cc:"Compras",fornecedor:"Mercado Livre",mat:"RH",full:554.1,desc:554.1,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_12615",mes:"Jan",cc:"Laboratorio",fornecedor:"Papelex",mat:"Insumo",full:359.52,desc:170.46,save:189.06,sla:0,status:"Em andamento",tipo:"PC"},
  {pedido:"PC_12616",mes:"Jan",cc:"Laboratorio",fornecedor:"Mercado Livre",mat:"Laboratório",full:509.9,desc:442.88,save:67.02,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_12617",mes:"Jan",cc:"T.I",fornecedor:"Mercado Livre",mat:"Informática",full:203.11,desc:203.11,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PG_12618",mes:"Jan",cc:"Processos",fornecedor:"Abnt",mat:"ADM",full:882,desc:882,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_12619",mes:"Jan",cc:"Laboratorio",fornecedor:"Mercado Livre",mat:"Insumo",full:36.98,desc:36.98,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_12620",mes:"Jan",cc:"Compras",fornecedor:"Mercado Livre",mat:"Insumo",full:59.99,desc:39.59,save:20.4,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_12621",mes:"Jan",cc:"Compras",fornecedor:"Mercado Livre",mat:"Informática",full:699,desc:699,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_12622",mes:"Jan",cc:"Compras",fornecedor:"Mercado Livre",mat:"Informática",full:38.7,desc:38.7,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"AD_12625",mes:"Jan",cc:"Compras",fornecedor:"Arquivei/Qive",mat:"ADM",full:1624,desc:1000,save:624,sla:0,status:"Concluído",tipo:"AD"},
  {pedido:"PG_12627",mes:"Jan",cc:"Compras",fornecedor:"Paisagista",mat:"Manutenção",full:1320,desc:1320,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_12628",mes:"Jan",cc:"Compras",fornecedor:"Mercado Livre",mat:"Manutenção",full:999.96,desc:899.97,save:99.99,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_12630",mes:"Jan",cc:"Compras",fornecedor:"Mercado Livre",mat:"Insumo",full:34.9,desc:34.9,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"AD_12631",mes:"Jan",cc:"Compras",fornecedor:"São Francisco",mat:"Manutenção",full:1620,desc:620,save:1000,sla:0,status:"Em andamento",tipo:"AD"},
  {pedido:"AD_12632",mes:"Jan",cc:"Compras",fornecedor:"Daivid",mat:"Manutenção",full:1600,desc:1320,save:280,sla:0,status:"Concluído",tipo:"AD"},
  {pedido:"PC_12633",mes:"Jan",cc:"Compras",fornecedor:"Mercado Livre",mat:"Informática",full:799.9,desc:487.9,save:312,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PG_12650",mes:"Jan",cc:"Compras",fornecedor:"Axa Seguros",mat:"ADM",full:1140.97,desc:1140.97,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_12651",mes:"Jan",cc:"RH",fornecedor:"Mercado Livre",mat:"RH",full:94.9,desc:72.65,save:22.25,sla:1,status:"Concluído",tipo:"PC"},
  {pedido:"PC_12652",mes:"Jan",cc:"RH",fornecedor:"Mercado Livre",mat:"RH",full:28.9,desc:28.9,save:0,sla:1,status:"Concluído",tipo:"PC"},
  {pedido:"PC_12653",mes:"Jan",cc:"RH",fornecedor:"Mercado Livre",mat:"RH",full:78.9,desc:38.9,save:40,sla:1,status:"Concluído",tipo:"PC"},
  // Fevereiro
  {pedido:"PC_22656",mes:"Fev",cc:"Next",fornecedor:"MRB Informatica",mat:"Insumo",full:158,desc:127.9,save:30.1,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PG_22657",mes:"Fev",cc:"Check in",fornecedor:"Kalunga",mat:"Insumo",full:152.4,desc:152.4,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PG_22658",mes:"Fev",cc:"Compras",fornecedor:"W&W Etiquetas",mat:"Insumo",full:1085,desc:1085,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_22659",mes:"Fev",cc:"Compras",fornecedor:"Edona",mat:"Limpeza",full:1001.28,desc:961.28,save:40,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22661",mes:"Fev",cc:"RH",fornecedor:"Mercado Livre",mat:"RH",full:395.58,desc:395.58,save:0,sla:1,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22662",mes:"Fev",cc:"T.I",fornecedor:"Mercado Livre",mat:"Informática",full:699,desc:699,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22663",mes:"Fev",cc:"Next",fornecedor:"W&W Etiquetas",mat:"Papelaria",full:952,desc:952,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22664",mes:"Fev",cc:"Laboratorio",fornecedor:"Cell Master",mat:"Insumo",full:352.79,desc:352.79,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22665",mes:"Fev",cc:"Laboratorio",fornecedor:"Embalagem Pratica",mat:"Embalagem",full:521.73,desc:521.73,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22666",mes:"Fev",cc:"Embalagem",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:19758,desc:19758,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22668",mes:"Fev",cc:"Compras",fornecedor:"Brazilian Plast",mat:"Embalagem",full:1509,desc:1509,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22669",mes:"Fev",cc:"Compras",fornecedor:"Mercado Livre",mat:"RH",full:620,desc:620,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22670",mes:"Fev",cc:"Compras",fornecedor:"Mercado Livre",mat:"RH",full:130,desc:130,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22671",mes:"Fev",cc:"T.I",fornecedor:"Mercado Livre",mat:"Informática",full:699,desc:699,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22672",mes:"Fev",cc:"T.I",fornecedor:"Mercado Livre",mat:"Informática",full:71.98,desc:71.98,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22673",mes:"Fev",cc:"Compras",fornecedor:"Elo 7",mat:"RH",full:677.6,desc:677.6,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22674",mes:"Fev",cc:"T.I",fornecedor:"Mercado Livre",mat:"Informática",full:524,desc:524,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PG_22676",mes:"Fev",cc:"Compras",fornecedor:"Darré & Bueno",mat:"ADM",full:1300,desc:1300,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_22678",mes:"Fev",cc:"Compras",fornecedor:"Mercado Livre",mat:"Insumo",full:383,desc:383,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22679",mes:"Fev",cc:"T.I",fornecedor:"Mercado Livre",mat:"Informática",full:190,desc:190,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_22680",mes:"Fev",cc:"Compras",fornecedor:"WKG",mat:"Papelaria",full:9850,desc:4800,save:5050,sla:0,status:"Em cotação",tipo:"PC"},
  // Março
  {pedido:"PG_32690",mes:"Mar",cc:"Embalagem",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:9990,desc:9990,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PG_32691",mes:"Mar",cc:"Embalagem",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:9768,desc:9768,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_32693",mes:"Mar",cc:"Next",fornecedor:"Mercado Livre",mat:"Insumo",full:301.32,desc:301.32,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_32694",mes:"Mar",cc:"T.I",fornecedor:"Mercado Livre",mat:"Informática",full:1332,desc:580,save:752,sla:0,status:"Em andamento",tipo:"PC"},
  {pedido:"PC_32695",mes:"Mar",cc:"Check in",fornecedor:"Embalagem Pratica",mat:"Embalagem",full:1063.66,desc:1063.66,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_32697",mes:"Mar",cc:"Parts Operations",fornecedor:"G4 Express",mat:"Logistica",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_32698",mes:"Mar",cc:"RH",fornecedor:"Pepperone",mat:"RH",full:10785,desc:9375,save:1410,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_32699",mes:"Mar",cc:"Compras",fornecedor:"Kalunga",mat:"Papelaria",full:277.3,desc:277.3,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_326110",mes:"Mar",cc:"T.I",fornecedor:"Dell",mat:"Informática",full:7689,desc:7361.56,save:327.44,sla:4,status:"Concluído",tipo:"PC"},
  {pedido:"PC_326102",mes:"Mar",cc:"Embalagem",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:10011.3,desc:10011.3,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PG_326110",mes:"Mar",cc:"Compras",fornecedor:"Flexform",mat:"Móveis",full:3444.16,desc:3444.16,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_326105",mes:"Mar",cc:"Compras",fornecedor:"W&W Etiquetas",mat:"Insumo",full:1199.9,desc:1199.9,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_326106",mes:"Mar",cc:"Compras",fornecedor:"MRE",mat:"Insumo",full:1777,desc:1777,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_326107",mes:"Mar",cc:"Compras",fornecedor:"6L",mat:"Insumo",full:475.55,desc:475.55,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_326109",mes:"Mar",cc:"T.I",fornecedor:"Notecomp",mat:"Informática",full:360,desc:360,save:0,sla:0,status:"Concluído",tipo:"PC"},
  // Abril
  {pedido:"PC_426115",mes:"Abr",cc:"RH",fornecedor:"Ecotevi",mat:"RH",full:592.2,desc:592.2,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426116",mes:"Abr",cc:"Compras",fornecedor:"Adegraf",mat:"Insumo",full:899.5,desc:899.5,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426117",mes:"Abr",cc:"T.I",fornecedor:"Kabum",mat:"Informática",full:290.03,desc:290.03,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426118",mes:"Abr",cc:"T.I",fornecedor:"Mercado Livre",mat:"Informática",full:1167.2,desc:781.2,save:386,sla:1,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426119",mes:"Abr",cc:"T.I",fornecedor:"Kabum",mat:"Informática",full:1333.32,desc:1216.67,save:116.65,sla:1,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426121",mes:"Abr",cc:"Compras",fornecedor:"Flexform",mat:"Móveis",full:3444.16,desc:3444.16,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PG_426122",mes:"Abr",cc:"Compras",fornecedor:"Dedetização",mat:"Manutenção",full:1450,desc:1450,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_426123",mes:"Abr",cc:"Compras",fornecedor:"Mercado Livre",mat:"Insumo",full:157.8,desc:157.8,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426125",mes:"Abr",cc:"Compras",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:18450,desc:18450,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426126",mes:"Abr",cc:"Compras",fornecedor:"Luana",mat:"Manutenção",full:1550,desc:1550,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426128",mes:"Abr",cc:"T.I",fornecedor:"Voke",mat:"Informática",full:2789,desc:2789,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426129",mes:"Abr",cc:"Next",fornecedor:"Mercado Livre",mat:"Insumo",full:303.72,desc:303.72,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426130",mes:"Abr",cc:"Next",fornecedor:"Mercado Livre",mat:"Insumo",full:481.94,desc:481.94,save:0,sla:1,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426131",mes:"Abr",cc:"RH",fornecedor:"Elo 7",mat:"RH",full:291.89,desc:291.89,save:0,sla:1,status:"Concluído",tipo:"PC"},
  {pedido:"PG_426132",mes:"Abr",cc:"Compras",fornecedor:"Porto Bank",mat:"ADM",full:60250,desc:24388.83,save:35861.17,sla:0,status:"Em andamento",tipo:"PG"},
  {pedido:"PG_426133",mes:"Abr",cc:"Compras",fornecedor:"Manutenção",mat:"Manutenção",full:250,desc:250,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_426134",mes:"Abr",cc:"Next",fornecedor:"Mercado Livre",mat:"Insumo",full:599.67,desc:349.17,save:250.5,sla:2,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426136",mes:"Abr",cc:"Compras",fornecedor:"Pague Menos",mat:"Insumo",full:586,desc:394.52,save:191.48,sla:7,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426137",mes:"Abr",cc:"Diretoria",fornecedor:"Nespresso",mat:"Café",full:1132.41,desc:1132.41,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426138",mes:"Abr",cc:"Compras",fornecedor:"Mercado Livre",mat:"Insumo",full:757.96,desc:757.96,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_426142",mes:"Abr",cc:"Compras",fornecedor:"NZB",mat:"Insumo",full:968,desc:637.45,save:330.55,sla:1,status:"Concluído",tipo:"PC"},
  {pedido:"PG_426144",mes:"Abr",cc:"Compras",fornecedor:"Arles",mat:"Manutenção",full:2410,desc:2410,save:0,sla:1,status:"Concluído",tipo:"PG"},
  // Maio
  {pedido:"PC_526151",mes:"Mai",cc:"Compras",fornecedor:"Mercado Livre",mat:"Insumo",full:825,desc:759.99,save:65.01,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_526152",mes:"Mai",cc:"Compras",fornecedor:"Mercado Livre",mat:"Insumo",full:249.99,desc:179.9,save:70.09,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_526154",mes:"Mai",cc:"Compras",fornecedor:"Edona",mat:"Limpeza",full:1036.78,desc:980.34,save:56.44,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_526155",mes:"Mai",cc:"Compras",fornecedor:"Dell",mat:"RH",full:7595.84,desc:7595.84,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_526156",mes:"Mai",cc:"Compras",fornecedor:"Flexform",mat:"Móveis",full:3444.16,desc:3444.16,save:0,sla:0,status:"Em andamento",tipo:"PC"},
  {pedido:"PG_526162",mes:"Mai",cc:"Compras",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:19003.5,desc:19003.5,save:0,sla:5,status:"Concluído",tipo:"PG"},
  {pedido:"PC_526164",mes:"Mai",cc:"Compras",fornecedor:"Mercado Livre",mat:"Embalagem",full:74.7,desc:65.7,save:9,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_526165",mes:"Mai",cc:"RH",fornecedor:"Mercado Livre",mat:"RH",full:64.99,desc:64.99,save:0,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PG_526166",mes:"Mai",cc:"Compras",fornecedor:"CLN produções",mat:"Logistica",full:10000,desc:10000,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PG_526167",mes:"Mai",cc:"Compras",fornecedor:"Logistica",mat:"Logistica",full:2000,desc:2000,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_526168",mes:"Mai",cc:"T.I",fornecedor:"Mercado Livre",mat:"Informática",full:329.67,desc:184.62,save:145.05,sla:0,status:"Concluído",tipo:"PC"},
  {pedido:"PC_526257",mes:"Mai",cc:"RH",fornecedor:"Mercado Livre",mat:"RH",full:520,desc:462.71,save:57.29,sla:2,status:"Em andamento",tipo:"PC"},
  {pedido:"PC_526258",mes:"Mai",cc:"Embalagem",fornecedor:"Tigre Embalagens",mat:"Embalagem",full:1800,desc:1371,save:429,sla:2,status:"Em andamento",tipo:"PC"},
  {pedido:"PC_526254",mes:"Mai",cc:"Compras",fornecedor:"Luana Ogota",mat:"Manutenção",full:36940,desc:34840,save:2100,sla:0,status:"Em andamento",tipo:"PC"},
  // Junho
  {pedido:"PG_626260",mes:"Jun",cc:"Compras",fornecedor:"Reembolso",mat:"ADM",full:350,desc:350,save:0,sla:0,status:"Concluído",tipo:"PG"},
  {pedido:"PC_626263",mes:"Jun",cc:"Compras",fornecedor:"Edona",mat:"Limpeza",full:819.12,desc:781.62,save:37.5,sla:2,status:"Em andamento",tipo:"PC"},
  // ES - Estoque
  {pedido:"ES_12612",mes:"Jan",cc:"Estoque",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"ES"},
  {pedido:"ES_12636",mes:"Jan",cc:"Estoque",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:0,desc:0,save:0,sla:3,status:"Concluído",tipo:"ES"},
  {pedido:"ES_12641",mes:"Jan",cc:"Qualidade",fornecedor:"Estoque",mat:"Insumo",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"ES"},
  {pedido:"ES_22677",mes:"Fev",cc:"Estoque",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"ES"},
  {pedido:"ES_22682",mes:"Fev",cc:"Estoque",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"ES"},
  {pedido:"ES_326106",mes:"Mar",cc:"Estoque",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"ES"},
  {pedido:"ES_326103",mes:"Mar",cc:"Check in",fornecedor:"Estoque",mat:"Insumo",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"ES"},
  {pedido:"ES_326104",mes:"Mar",cc:"Estoque",fornecedor:"Estoque",mat:"Insumo",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"ES"},
  {pedido:"ES_326110",mes:"Mar",cc:"Estoque",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"ES"},
  {pedido:"ES_326112",mes:"Mar",cc:"Laboratorio",fornecedor:"Estoque",mat:"Insumo",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"ES"},
  {pedido:"ES_426120",mes:"Abr",cc:"Embalagem",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:0,desc:0,save:0,sla:1,status:"Concluído",tipo:"ES"},
  {pedido:"ES_426148",mes:"Abr",cc:"Embalagem",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:0,desc:0,save:0,sla:1,status:"Concluído",tipo:"ES"},
  {pedido:"ES_526163",mes:"Mai",cc:"Embalagem",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:0,desc:0,save:0,sla:5,status:"Concluído",tipo:"ES"},
  {pedido:"ES_526255",mes:"Mai",cc:"Embalagem",fornecedor:"Silva Artes Graficas",mat:"Embalagem",full:0,desc:0,save:0,sla:0,status:"Concluído",tipo:"ES"},
  {pedido:"ES_526261",mes:"Jun",cc:"RH",fornecedor:"Estoque",mat:"RH",full:0,desc:0,save:0,sla:3,status:"Concluído",tipo:"ES"},
];

const mesesOrdem = ['Jan','Fev','Mar','Abr','Mai','Jun'];

function fmt(v) {
  return 'R$ ' + Math.round(v).toLocaleString('pt-BR');
}

// KPIs exatos por mês vindos da planilha
const KPIS_POR_MES = {
  'Total':   { total:198, save:51081.04, slaMedia:1.86, slaCnt:43, aberto:24, andamento:19, cotacao:5 },
  '01_jan':  { total:51,  save:2720.23,  slaMedia:1.5,  slaCnt:12, aberto:7,  andamento:7,  cotacao:0 },
  '02_Fev':  { total:30,  save:5120.10,  slaMedia:1.0,  slaCnt:3,  aberto:1,  andamento:0,  cotacao:1 },
  '03_Mar':  { total:42,  save:2568.38,  slaMedia:2.25, slaCnt:4,  aberto:9,  andamento:5,  cotacao:4 },
  '04_Abr':  { total:35,  save:37146.67, slaMedia:2.09, slaCnt:11, aberto:1,  andamento:1,  cotacao:0 },
  '05_Mai':  { total:36,  save:3488.16,  slaMedia:1.9,  slaCnt:10, aberto:5,  andamento:5,  cotacao:0 },
  '06_Jun':  { total:4,   save:37.50,    slaMedia:2.67, slaCnt:3,  aberto:1,  andamento:1,  cotacao:0 },
};

const MES_LABEL = {
  'Total':'Jan–Jun','01_jan':'Janeiro','02_Fev':'Fevereiro','03_Mar':'Março',
  '04_Abr':'Abril','05_Mai':'Maio','06_Jun':'Junho'
};

let mesSelecionado = 'Total';
let isBaseData = true;

function filtrarMes(mes, btn) {
  mesSelecionado = mes;
  document.querySelectorAll('.mes-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  if (isBaseData) {
    const k = KPIS_POR_MES[mes] || KPIS_POR_MES['Total'];
    aplicarKPIs(k, MES_LABEL[mes]);
  } else {
    const filtrado = mes === 'Total' ? allData : allData.filter(d => normalizeMes(d.mes) === mes);
    renderKPIs(filtrado);
  }

  const dadosFiltrados = mes === 'Total' ? allData : allData.filter(d => normalizeMes(d.mes) === mes);
  buildCharts(dadosFiltrados);
  renderTabela(dadosFiltrados);
}

function normalizeMes(m) {
  const map = {'Jan':'01_jan','Fev':'02_Fev','Mar':'03_Mar','Abr':'04_Abr','Mai':'05_Mai','Jun':'06_Jun'};
  return map[m] || m;
}

function aplicarKPIs(k, periodoLabel) {
  document.getElementById('kpi-total').textContent = k.total;
  document.getElementById('kpi-total-sub').textContent = periodoLabel + ' · todos os registros';
  document.getElementById('kpi-save').textContent = 'R$ ' + Math.round(k.save).toLocaleString('pt-BR');
  document.getElementById('kpi-save-sub').textContent = 'Economia sobre valor bruto';
  document.getElementById('kpi-sla').textContent = k.slaMedia > 0 ? k.slaMedia.toFixed(1).replace('.',',') + ' dias' : '—';
  document.getElementById('kpi-sla-sub').textContent = k.slaCnt + ' pedidos com SLA registrado';
  document.getElementById('kpi-aberto').textContent = k.aberto;
  document.getElementById('kpi-aberto-sub').textContent = k.andamento + ' em andamento · ' + k.cotacao + ' em cotação';
}



function renderKPIs(data) {
  const totalSave = data.reduce((a,d)=>a+(d.save>0?d.save:0),0);
  const comSLA = data.filter(d=>d.sla>0);
  const slaMedia = comSLA.length > 0 ? comSLA.reduce((a,d)=>a+d.sla,0)/comSLA.length : 0;
  const andamento = data.filter(d=>d.status==='Em andamento').length;
  const cotacao = data.filter(d=>d.status==='Em cotação').length;
  aplicarKPIs({
    total: data.length, save: totalSave, slaMedia, slaCnt: comSLA.length,
    aberto: andamento + cotacao, andamento, cotacao
  }, MES_LABEL[mesSelecionado] || 'Período');
}
let charts = {};

function destroyChart(id) {
  if (charts[id]) { charts[id].destroy(); delete charts[id]; }
}

function buildCharts(data) {
  // Monthly
  destroyChart('monthly');
  const byMes = {};
  mesesOrdem.forEach(m => byMes[m] = {full:0,desc:0,save:0});
  data.forEach(d => {
    if (byMes[d.mes]) {
      byMes[d.mes].full += d.full;
      byMes[d.mes].desc += d.desc;
      byMes[d.mes].save += (d.save>0?d.save:0);
    }
  });
  const mLabels = mesesOrdem.filter(m => byMes[m].full > 0 || byMes[m].desc > 0);
  charts['monthly'] = new Chart(document.getElementById('chart-monthly'), {
    type: 'bar',
    data: {
      labels: mLabels,
      datasets: [
        { label:'Valor Bruto', data: mLabels.map(m=>Math.round(byMes[m].full)), backgroundColor:'rgba(79,142,247,0.6)', borderColor:'#4f8ef7', borderWidth:1, borderRadius:4 },
        { label:'Com Desconto', data: mLabels.map(m=>Math.round(byMes[m].desc)), backgroundColor:'rgba(52,211,153,0.6)', borderColor:'#34d399', borderWidth:1, borderRadius:4 },
        { type:'line', label:'Save', data: mLabels.map(m=>Math.round(byMes[m].save)), borderColor:'#f59e0b', backgroundColor:'rgba(245,158,11,0.1)', borderWidth:2, pointRadius:4, pointBackgroundColor:'#f59e0b', tension:0.4, yAxisID:'y1', datalabels:{display:false} }
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      interaction:{mode:'index',intersect:false},
      plugins:{
        legend:{display:false},
        tooltip:{ backgroundColor:'#1c2030', borderColor:'rgba(255,255,255,0.1)', borderWidth:1, callbacks:{ label: ctx => ' ' + ctx.dataset.label + ': R$ ' + ctx.parsed.y.toLocaleString('pt-BR') } },
        datalabels:{
          display: ctx => ctx.dataset.type !== 'line',
          anchor:'end', align:'end',
          color:'#8b91a8', font:{size:9},
          formatter: v => v > 0 ? 'R$'+Math.round(v/1000)+'k' : ''
        }
      },
      scales:{
        x:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:11}} },
        y:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:11}, callback: v=>'R$'+Math.round(v/1000)+'k'} },
        y1:{ position:'right', grid:{display:false}, ticks:{color:'#f59e0b',font:{size:11}, callback: v=>'R$'+Math.round(v/1000)+'k'} }
      }
    }
  });

  // Status donut
  destroyChart('status');
  const statusMap = {};
  data.forEach(d => { statusMap[d.status] = (statusMap[d.status]||0)+1; });
  const sLabels = Object.keys(statusMap);
  const sColors = {'Concluído':'#34d399','Em andamento':'#4f8ef7','Em cotação':'#f59e0b','Adiado':'#8b91a8','Reprovado':'#f87171'};
  charts['status'] = new Chart(document.getElementById('chart-status'), {
    type: 'doughnut',
    data: {
      labels: sLabels,
      datasets:[{ data: sLabels.map(s=>statusMap[s]), backgroundColor: sLabels.map(s=>sColors[s]||'#555d75'), borderWidth:0, hoverOffset:4 }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, cutout:'65%',
      plugins:{ legend:{display:false}, tooltip:{ backgroundColor:'#1c2030', borderColor:'rgba(255,255,255,0.1)', borderWidth:1 }, datalabels:{display:false} } }
  });

  // Update status bars
  const total = data.length;
  const statusListEl = document.getElementById('status-list');
  const statusOrder = ['Concluído','Em andamento','Em cotação','Adiado','Reprovado'];
  statusListEl.innerHTML = statusOrder.map(s => {
    const cnt = statusMap[s]||0;
    const pct = total>0?(cnt/total*100):0;
    const c = sColors[s]||'#555';
    return `<div class="status-row">
      <div class="status-label"><div class="dot" style="background:${c}"></div>${s}</div>
      <div class="status-bar-bg"><div class="status-bar-fill" style="width:${pct.toFixed(1)}%;background:${c}"></div></div>
      <div class="status-num">${cnt}</div>
    </div>`;
  }).join('');

  // Material horizontal bar
  destroyChart('material');
  const matMap = {};
  data.forEach(d => { if(d.mat && d.desc>0) matMap[d.mat]=(matMap[d.mat]||0)+d.desc; });
  const matSorted = Object.entries(matMap).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const matColors = ['#4f8ef7','#34d399','#f59e0b','#7c5ef7','#22d3ee','#f87171','#a78bfa','#fb923c','#4ade80','#38bdf8'];
  charts['material'] = new Chart(document.getElementById('chart-material'), {
    type: 'bar',
    data: {
      labels: matSorted.map(m=>m[0]),
      datasets:[{ data: matSorted.map(m=>Math.round(m[1])), backgroundColor: matColors, borderRadius:4, borderSkipped:false }]
    },
    options:{
      indexAxis:'y', responsive:true, maintainAspectRatio:false,
      plugins:{
        legend:{display:false},
        tooltip:{ backgroundColor:'#1c2030', borderColor:'rgba(255,255,255,0.1)', borderWidth:1, callbacks:{label: ctx=>' R$ '+ctx.parsed.x.toLocaleString('pt-BR')} },
        datalabels:{ anchor:'end', align:'right', color:'#8b91a8', font:{size:9}, formatter: v => 'R$'+Math.round(v/1000)+'k' }
      },
      scales:{
        x:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:10}, callback:v=>'R$'+Math.round(v/1000)+'k'} },
        y:{ grid:{display:false}, ticks:{color:'#8b91a8',font:{size:10}} }
      }
    }
  });

  // Centro de Custo
  destroyChart('cc');
  const ccMap = {};
  data.forEach(d => { if(d.cc) ccMap[d.cc]=(ccMap[d.cc]||0)+1; });
  const ccSorted = Object.entries(ccMap).sort((a,b)=>b[1]-a[1]).slice(0,8);
  charts['cc'] = new Chart(document.getElementById('chart-cc'), {
    type: 'bar',
    data: {
      labels: ccSorted.map(c=>c[0]),
      datasets:[{ data: ccSorted.map(c=>c[1]), backgroundColor:'rgba(124,94,247,0.7)', borderColor:'#7c5ef7', borderWidth:1, borderRadius:4 }]
    },
    options:{
      indexAxis:'y', responsive:true, maintainAspectRatio:false,
      plugins:{
        legend:{display:false},
        tooltip:{ backgroundColor:'#1c2030', borderColor:'rgba(255,255,255,0.1)', borderWidth:1 },
        datalabels:{ anchor:'end', align:'right', color:'#8b91a8', font:{size:9}, formatter: v => v + ' pedidos' }
      },
      scales:{
        x:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:10}} },
        y:{ grid:{display:false}, ticks:{color:'#8b91a8',font:{size:10}} }
      }
    }
  });

  destroyChart('pedidos-mes');
  const pedidosPorMes = mesesOrdem.map(m => data.filter(d => d.mes === m).length).filter((_,i) => mesesOrdem[i]);
  const mLabelsPedidos = mesesOrdem.filter((_,i) => pedidosPorMes[i] > 0 || true);
  charts['pedidos-mes'] = new Chart(document.getElementById('chart-pedidos-mes'), {
    type: 'bar',
    data: {
      labels: mesesOrdem,
      datasets:[{
        data: mesesOrdem.map(m => data.filter(d => d.mes === m).length),
        backgroundColor: mesesOrdem.map((_,i) => `hsla(${210 + i*15},80%,65%,0.75)`),
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{
        legend:{display:false},
        tooltip:{ backgroundColor:'#1c2030', borderColor:'rgba(255,255,255,0.1)', borderWidth:1, callbacks:{ label: ctx => ' ' + ctx.parsed.y + ' pedidos' } },
        datalabels:{ anchor:'end', align:'end', color:'#8b91a8', font:{size:10, weight:'bold'}, formatter: v => v > 0 ? v : '' }
      },
      scales:{
        x:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:11}} },
        y:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:11}} }
      }
    }
  });


  destroyChart('tipo');
  const tipoMap = {};
  data.forEach(d => { if(d.tipo) tipoMap[d.tipo]=(tipoMap[d.tipo]||0)+1; });
  const tipoLabels = Object.keys(tipoMap);
  const tipoColors = {'PC':'#4f8ef7','PG':'#34d399','AD':'#f59e0b','ES':'#22d3ee'};
  charts['tipo'] = new Chart(document.getElementById('chart-tipo'), {
    type: 'doughnut',
    data: {
      labels: tipoLabels.map(t => ({PC:'Compra',PG:'Pagamento',AD:'Administrativo',ES:'Estoque'}[t]||t)),
      datasets:[{ data: tipoLabels.map(t=>tipoMap[t]), backgroundColor: tipoLabels.map(t=>tipoColors[t]||'#22d3ee'), borderWidth:0, hoverOffset:4 }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, cutout:'45%',
      plugins:{
        legend:{ display:true, position:'bottom', labels:{ color:'#8b91a8', font:{size:11}, padding:10, boxWidth:10 } },
        tooltip:{ backgroundColor:'#1c2030', borderColor:'rgba(255,255,255,0.1)', borderWidth:1,
          callbacks:{ label: ctx => ' ' + ctx.label + ': ' + ctx.parsed } },
        datalabels:{
          display: true,
          color: '#fff',
          font: { size: 11, weight: 'bold' },
          formatter: (value, ctx) => value > 0 ? value : ''
        }
      }
    }
  });
}

// ═══ TABELA ═══
let filtroAtivo = 'Todos';
function renderTabela(data) {
  const filtered = filtroAtivo === 'Todos' ? data : data.filter(d => d.status === filtroAtivo);
  const statusClass = {
    'Concluído':'pill-green','Em andamento':'pill-blue',
    'Em cotação':'pill-amber','Adiado':'pill-gray','Reprovado':'pill-red'
  };
  const rows = filtered.slice(0,50).map(d => `<tr>
    <td style="color:var(--text);font-weight:500">${d.pedido}</td>
    <td>${d.mes}</td>
    <td>${d.cc}</td>
    <td>${d.fornecedor}</td>
    <td>${d.mat}</td>
    <td>${d.full>0?'R$ '+d.full.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}):'-'}</td>
    <td style="color:var(--cyan)">${d.desc>0?'R$ '+d.desc.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}):'-'}</td>
    <td style="color:var(--green)">${d.save>0?'R$ '+d.save.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}):'-'}</td>
    <td><span class="pill ${statusClass[d.status]||'pill-gray'}">${d.status}</span></td>
  </tr>`).join('');
  document.getElementById('tabela-body').innerHTML = rows;
}

function filtrarTabela(status, btn) {
  filtroAtivo = status;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTabela(allData);
}

// ═══ UPLOAD ═══
function processarArquivo(file) {
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const wb = XLSX.read(e.target.result, {type:'binary'});
      // Tenta ler aba "Atividade" ou primeira aba
      const sheetName = wb.SheetNames.includes('Atividade') ? 'Atividade' : wb.SheetNames[0];
      const ws = wb.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(ws, {defval:''});

      if (!json.length) { alert('Planilha vazia ou formato não reconhecido.'); return; }

      // Mapear colunas flexivelmente
      const cols = Object.keys(json[0]);
      // Mapeamento exato primeiro, depois parcial como fallback
      const mapCol = (candidates) => {
        // Tenta match exato (case-insensitive)
        for (const c of candidates) {
          const exact = cols.find(col => col.trim().toLowerCase() === c.trim().toLowerCase());
          if (exact) return exact;
        }
        // Fallback: contém
        for (const c of candidates) {
          const partial = cols.find(col => col.toLowerCase().includes(c.toLowerCase()));
          if (partial) return partial;
        }
        return null;
      };

      const colStatus = mapCol(['Status ','Status','status']);
      const colPedido = mapCol(['Pedido','pedido','Order']);
      const colMes    = mapCol(['Mês','Mes','mes']);
      const colCC     = mapCol(['Centro de Custo','centro de custo','CC']);
      const colForn   = mapCol(['Fornecedor','fornecedor','Supplier']);
      const colMat    = mapCol(['Tipo de Material','tipo de material']);
      const colFull   = mapCol(['Valor Full','valor full']);
      const colDesc   = mapCol(['Valor com Desconto','valor com desconto']);
      const colSave   = mapCol(['Save','save','Economia']);
      const colTipo   = mapCol(['Tipo','tipo']);
      const colSLA    = mapCol(['SLA','sla']);

      const mesesMap = {'01_jan':'Jan','02_fev':'Fev','02_Fev':'Fev','03_mar':'Mar','03_Mar':'Mar',
        '04_abr':'Abr','04_Abr':'Abr','05_mai':'Mai','05_Mai':'Mai','06_jun':'Jun','06_Jun':'Jun',
        '07_jul':'Jul','08_ago':'Ago','09_set':'Set','10_out':'Out','11_nov':'Nov','12_dez':'Dez',
        'jan':'Jan','fev':'Fev','mar':'Mar','abr':'Abr','mai':'Mai','jun':'Jun'};

      console.log('Colunas mapeadas:', {colStatus, colPedido, colMes, colCC, colForn, colMat, colFull, colDesc, colSave, colTipo, colSLA});

      if (!colStatus) { alert('Coluna "Status" não encontrada. Verifique a planilha.'); return; }


        .filter(row => {
          const st = String(row[colStatus]||'').trim();
          return st !== '' && st !== 'undefined' && st !== 'null' && st !== 'NaN';
        })
        .map(row => ({
          pedido: String(row[colPedido]||''),
          mes: mesesMap[String(row[colMes]||'').trim()] || String(row[colMes]||'').split('_').pop() || '?',
          cc: String(row[colCC]||''),
          fornecedor: String(row[colForn]||''),
          mat: String(row[colMat]||''),
          full: parseFloat(row[colFull])||0,
          desc: parseFloat(row[colDesc])||0,
          save: parseFloat(row[colSave])||0,
          sla: parseFloat(row[colSLA])||0,
          status: String(row[colStatus]||''),
          tipo: String(row[colTipo]||'')
        }));

      if (newData.length < 1) { alert('Nenhum dado reconhecido. Verifique se a planilha tem aba "Atividade" com coluna "Status".'); return; }

      allData = newData;
      isBaseData = false;
      renderTudo();

      const statusEl = document.getElementById('upload-status');
      statusEl.style.display = 'block';
      statusEl.textContent = `✓ ${file.name} carregado com sucesso — ${newData.length} registros importados`;
      setTimeout(() => statusEl.style.display = 'none', 5000);
    } catch(err) {
      alert('Erro ao processar arquivo: ' + err.message);
    }
  };
  reader.readAsBinaryString(file);
}

function renderTudo() {
  const k = KPIS_POR_MES['Total'];
  aplicarKPIs(k, 'Jan–Jun');
  buildCharts(allData);
  renderTabela(allData);
}

document.getElementById('file-input').addEventListener('change', function(e) {
  if (e.target.files[0]) processarArquivo(e.target.files[0]);
});

// Drag & Drop
const zone = document.getElementById('upload-zone');
zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
zone.addEventListener('drop', e => {
  e.preventDefault();
  zone.classList.remove('drag-over');
  if (e.dataTransfer.files[0]) processarArquivo(e.dataTransfer.files[0]);
});

// Init
renderTudo();
buildNegoCharts();

function buildNegoCharts() {
  // Internet: comparativo mensal + projeção save
  new Chart(document.getElementById('chart-internet'), {
    type: 'bar',
    data: {
      labels: ['Valor Mensal', 'Save Mensal', 'Save 12 meses', 'Save 36 meses'],
      datasets: [
        { label:'Mundivox', data:[2352.85, 0, 0, 0], backgroundColor:'rgba(248,113,113,0.7)', borderRadius:4 },
        { label:'Vivo', data:[1500, 852.85, 10234.20, 30702.60], backgroundColor:['rgba(52,211,153,0.7)','rgba(245,158,11,0.7)','rgba(79,142,247,0.7)','rgba(124,94,247,0.7)'], borderRadius:4 }
      ]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ display:true, position:'top', labels:{color:'#8b91a8',font:{size:11},boxWidth:10} },
        tooltip:{ backgroundColor:'#1c2030', borderColor:'rgba(255,255,255,0.1)', borderWidth:1,
          callbacks:{ label: ctx => ' R$ ' + ctx.parsed.y.toLocaleString('pt-BR',{minimumFractionDigits:2}) }
        },
        datalabels:{display:false}
      },
      scales:{
        x:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:10}} },
        y:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:10}, callback: v => 'R$'+Math.round(v/1000)+'k'} }
      }
    }
  });

  // Seguro Fiança: horizontal comparativo
  new Chart(document.getElementById('chart-fianca'), {
    type: 'bar',
    data: {
      labels: ['Valor Full', 'Com Desconto', 'Save'],
      datasets:[{
        data: [55204.74, 47475.75, 7728.99],
        backgroundColor: ['rgba(248,113,113,0.7)','rgba(52,211,153,0.7)','rgba(245,158,11,0.7)'],
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options:{
      indexAxis:'y', responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false}, tooltip:{
        backgroundColor:'#1c2030', borderColor:'rgba(255,255,255,0.1)', borderWidth:1,
        callbacks:{ label: ctx => ' R$ ' + ctx.parsed.x.toLocaleString('pt-BR',{minimumFractionDigits:2}) }
      }, datalabels:{display:false}},
      scales:{
        x:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:10}, callback: v=>'R$'+Math.round(v/1000)+'k'} },
        y:{ grid:{display:false}, ticks:{color:'#8b91a8',font:{size:11}} }
      }
    }
  });

  // Plataforma Assinatura
  new Chart(document.getElementById('chart-assinatura'), {
    type: 'bar',
    data: {
      labels: ['Mensal Clicksign', 'Mensal D4sign', 'Save Anual'],
      datasets:[{
        data: [281.38, 99.00, 2188.56],
        backgroundColor: ['rgba(248,113,113,0.7)','rgba(52,211,153,0.7)','rgba(245,158,11,0.7)'],
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false}, tooltip:{
        backgroundColor:'#1c2030', borderColor:'rgba(255,255,255,0.1)', borderWidth:1,
        callbacks:{ label: ctx => ' R$ ' + ctx.parsed.y.toLocaleString('pt-BR',{minimumFractionDigits:2}) }
      }, datalabels:{display:false}},
      scales:{
        x:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:10}} },
        y:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{color:'#555d75',font:{size:10}, callback: v=>'R$'+v} }
      }
    }
  });
}
