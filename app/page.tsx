"use client"

import type React from "react"

import { useState } from "react"
import {
  Eye,
  EyeOff,
  Heart,
  ArrowLeft,
  Clock,
  Users,
  DollarSign,
  MessageCircle,
  Home,
  Grid3X3,
  HeadphonesIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type Screen = "login" | "home" | "receitas" | "recipes" | "recipe-detail" | "support"
type RecipeType = "frutas" | "bolos" | "geladinhos"

interface Recipe {
  id: string
  name: string
  category: RecipeType
  fruitType?: "morango" | "banana" | "laranja"
  image: string
  imageUrl?: string
  ingredients: string[]
  instructions: string[]
  tip: string
  suggestedPrice?: string
  difficulty: "Fácil" | "Médio" | "Difícil"
  time: string
  servings?: string
  description?: string
}

const recipes: Recipe[] = [
  {
    id: "1",
    name: "Torta de Morango com Creme",
    category: "frutas",
    fruitType: "morango",
    image: "🍓",
    imageUrl: "/images/torta-morango-creme.jpg",
    description:
      "Uma torta clássica com base crocante, creme suave e morangos frescos, ideal para sobremesas em festas ou vendas em fatias.",
    servings: "8 porções",
    ingredients: [
      "Base: 200g de biscoito tipo Maria ou maisena",
      "100g de manteiga derretida",
      "Creme: 500ml de leite integral",
      "4 gemas, 100g de açúcar",
      "40g de amido de milho",
      "1 colher de chá de essência de baunilha",
      "Cobertura: 500g de morangos frescos",
      "200g de geleia de morango",
    ],
    instructions: [
      "Base: Triture os biscoitos no liquidificador até virar uma farofa fina",
      "Misture com a manteiga derretida até formar uma massa homogênea",
      "Forre o fundo de uma forma de aro removível (22cm) e pressione bem",
      "Asse a 180°C por 10 minutos. Deixe esfriar",
      "Creme: Em uma panela, aqueça o leite (reserve 50ml)",
      "Misture as gemas, o açúcar, o amido de milho e o leite reservado",
      "Despeje no leite quente, mexendo em fogo médio até engrossar (5-7 min)",
      "Adicione a baunilha, mexa e deixe esfriar coberto com filme plástico",
      "Montagem: Espalhe o creme frio sobre a base",
      "Corte os morangos ao meio e disponha em círculos sobre o creme",
      "Aqueça a geleia levemente e pincele sobre os morangos",
      "Leve à geladeira por 2 horas antes de servir",
    ],
    tip: "Use morangos grandes e brilhantes para um visual premium. Use biscoitos e morangos da estação para reduzir custos! 💕",
    suggestedPrice: "Fatias: R$ 8-12 | Torta inteira: R$ 60-80",
    difficulty: "Médio",
    time: "1h + 2h geladeira",
  },
  {
    id: "2",
    name: "Cheesecake de Morango",
    category: "frutas",
    fruitType: "morango",
    image: "🍰",
    imageUrl: "/images/cheesecake-morango.jpg",
    description:
      "Sobremesa sofisticada com textura cremosa e toque azedinho dos morangos, perfeita para eventos ou vendas individuais.",
    servings: "10 porções",
    ingredients: [
      "Base: 200g de biscoito maisena",
      "80g de manteiga derretida",
      "Recheio: 600g de cream cheese",
      "150g de açúcar, 200ml de creme de leite fresco",
      "3 ovos, 1 colher de chá de essência de baunilha",
      "Cobertura: 300g de morangos frescos",
      "200g de geleia de morango",
    ],
    instructions: [
      "Base: Triture os biscoitos, misture com a manteiga derretida",
      "Forre uma forma de aro removível (22cm) e asse por 10 min a 180°C",
      "Recheio: Bata o cream cheese com o açúcar até ficar cremoso",
      "Adicione os ovos um a um, o creme de leite e a baunilha",
      "Bata até homogeneizar e despeje sobre a base",
      "Asse a 160°C por 50 minutos (o centro deve estar levemente mole)",
      "Deixe esfriar no forno com a porta entreaberta",
      "Cobertura: Corte os morangos ao meio, disponha sobre o cheesecake frio",
      "Aqueça a geleia até ficar fluida e pincele sobre os morangos",
      "Leve à geladeira por 4 horas",
    ],
    tip: "Decore com raspas de chocolate branco para um toque gourmet. Substitua o cream cheese por marcas econômicas de qualidade! ✨",
    suggestedPrice: "Fatias: R$ 10-15 | Inteiro: R$ 80-100",
    difficulty: "Difícil",
    time: "1h 30min + 4h geladeira",
  },
  {
    id: "3",
    name: "Smoothie de Morango",
    category: "frutas",
    fruitType: "morango",
    image: "🥤",
    imageUrl: "/images/smoothie-morango.jpg",
    description: "Bebida refrescante e saudável, ideal para cafés, lanchonetes ou vendas em copos personalizados.",
    servings: "2 copos de 300ml",
    ingredients: [
      "200g de morangos frescos",
      "1 banana madura",
      "150ml de iogurte natural",
      "100ml de leite integral",
      "1 colher de sopa de mel",
    ],
    instructions: [
      "Lave e retire os cabinhos dos morangos",
      "Corte a banana em rodelas",
      "Coloque todos os ingredientes no liquidificador",
      "Bata por 1 minuto até ficar cremoso",
      "Sirva imediatamente em copos altos com gelo, se desejar",
    ],
    tip: "Use canudos coloridos e decore com um morango na borda do copo. Use morangos da estação e iogurte caseiro para baratear! 🌟",
    suggestedPrice: "R$ 8-12 por copo",
    difficulty: "Fácil",
    time: "5 minutos",
  },
  {
    id: "4",
    name: "Pavê de Morango",
    category: "frutas",
    fruitType: "morango",
    image: "🥄",
    imageUrl: "/images/pave-morango.jpg",
    description: "Sobremesa prática e visualmente atraente, ideal para vendas em potes individuais ou travessas.",
    servings: "8 porções",
    ingredients: [
      "200g de biscoito champanhe",
      "1 lata de leite condensado (395g)",
      "200ml de creme de leite",
      "1 colher de chá de essência de baunilha",
      "400g de morangos frescos",
    ],
    instructions: [
      "Creme: Misture o leite condensado, o creme de leite e a baunilha",
      "Misture em uma tigela até ficar homogêneo. Reserve",
      "Montagem: Em uma travessa ou potes individuais",
      "Faça camadas alternadas de biscoito champanhe (umedecido rapidamente em leite)",
      "Adicione creme e morangos fatiados",
      "Finalize com morangos inteiros ou fatiados",
      "Leve à geladeira por 4 horas antes de servir",
    ],
    tip: "Use potes transparentes para destacar as camadas. Decore com folhinhas de manjericão. Biscoitos champanhe são baratos! 💕",
    suggestedPrice: "Potes 200g: R$ 10-15 | Travessa: R$ 50-70",
    difficulty: "Fácil",
    time: "30 min + 4h geladeira",
  },
  {
    id: "5",
    name: "Mousse de Morango",
    category: "frutas",
    fruitType: "morango",
    image: "🍓",
    imageUrl: "/images/mousse-morango.png",
    description: "Sobremesa leve e cremosa, ideal para vendas em copos ou taças individuais.",
    servings: "6 porções",
    ingredients: [
      "300g de morangos frescos",
      "1 lata de leite condensado (395g)",
      "200ml de creme de leite",
      "12g de gelatina incolor",
    ],
    instructions: [
      "Hidrate a gelatina em 5 colheres de sopa de água fria por 5 minutos",
      "Dissolva em banho-maria ou micro-ondas (10 segundos)",
      "Bata os morangos com o leite condensado no liquidificador até formar um purê",
      "Adicione o creme de leite e a gelatina dissolvida, misturando bem",
      "Despeje em taças ou copos",
      "Leve à geladeira por 3 horas",
    ],
    tip: "Decore com morangos fatiados e chantilly. Use copos descartáveis para reduzir custos! ✨",
    suggestedPrice: "R$ 8-12 por porção de 150g",
    difficulty: "Fácil",
    time: "30 min + 3h geladeira",
  },
  {
    id: "6",
    name: "Cupcake de Morango com Chantilly",
    category: "frutas",
    fruitType: "morango",
    image: "🧁",
    imageUrl: "/images/cupcake-morango.jpg",
    description: "Cupcakes fofos com sabor de morango, perfeitos para festas ou vendas unitárias.",
    servings: "12 cupcakes",
    ingredients: [
      "Massa: 200g de farinha de trigo",
      "150g de açúcar, 100g de manteiga",
      "2 ovos, 100g de morangos picados",
      "1 colher de sopa de fermento em pó",
      "100ml de leite",
      "Cobertura: 200ml de creme de leite fresco",
      "50g de açúcar de confeiteiro",
      "100g de morangos frescos",
    ],
    instructions: [
      "Massa: Bata a manteiga com o açúcar até ficar cremosa",
      "Adicione os ovos, a farinha, o fermento e o leite, misturando bem",
      "Incorpore os morangos picados",
      "Coloque a massa em forminhas de cupcake (2/3 cheias)",
      "Asse a 180°C por 20 minutos. Deixe esfriar",
      "Cobertura: Bata o creme de leite com o açúcar até formar chantilly",
      "Cubra os cupcakes com bico de confeiteiro",
      "Decore com morangos",
    ],
    tip: "Use forminhas coloridas e embalagens individuais para venda. Produza em grandes quantidades para reduzir custos! 🌸",
    suggestedPrice: "R$ 5-8 por unidade",
    difficulty: "Médio",
    time: "45 minutos",
  },
  {
    id: "7",
    name: "Sorvete de Morango Caseiro",
    category: "frutas",
    fruitType: "morango",
    image: "🍨",
    imageUrl: "/images/sorvete-morango.jpg",
    description: "Sorvete cremoso e natural, ideal para vendas em potes ou casquinhas.",
    servings: "1 litro",
    ingredients: [
      "500g de morangos frescos",
      "500ml de creme de leite fresco",
      "1 lata de leite condensado (395g)",
      "1 colher de sopa de suco de limão",
    ],
    instructions: [
      "Bata os morangos com o leite condensado e o suco de limão no liquidificador",
      "Bata até formar um purê",
      "Bata o creme de leite até formar picos moles",
      "Misture delicadamente com o purê de morango",
      "Despeje em um recipiente e congele por 6 horas",
      "Mexa a cada hora para evitar cristais de gelo",
    ],
    tip: "Sirva em potes de 200ml ou casquinhas com pedaços de morango. Use morangos da estação! 🍓",
    suggestedPrice: "Potes 200ml: R$ 10-15",
    difficulty: "Fácil",
    time: "30 min + 6h congelador",
  },
  {
    id: "8",
    name: "Geleia de Morango Artesanal",
    category: "frutas",
    fruitType: "morango",
    image: "🫙",
    imageUrl: "/images/geleia-morango.jpg",
    description: "Geleia caseira para venda em potes, ideal para acompanhar pães, bolos ou sobremesas.",
    servings: "500g",
    ingredients: ["1kg de morangos frescos", "600g de açúcar", "2 colheres de sopa de suco de limão"],
    instructions: [
      "Lave e pique os morangos",
      "Coloque em uma panela com o açúcar e o suco de limão",
      "Cozinhe em fogo baixo, mexendo ocasionalmente",
      "Cozinhe por 40 minutos até engrossar",
      "Teste no prato frio: a geleia deve firmar",
      "Envase em potes esterilizados enquanto quente",
      "Tampe e deixe esfriar de cabeça para baixo para selar",
    ],
    tip: "Use potes de vidro com rótulos personalizados. Produza em grande quantidade para reduzir custos! 💕",
    suggestedPrice: "Potes 200g: R$ 15-20",
    difficulty: "Médio",
    time: "1h",
  },
  {
    id: "9",
    name: "Bolo de Morango com Ganache",
    category: "frutas",
    fruitType: "morango",
    image: "🎂",
    imageUrl: "/images/bolo-morango-ganache.jpg",
    description: "Bolo fofinho com recheio de morango e cobertura sofisticada, ideal para festas ou fatias.",
    servings: "12 porções",
    ingredients: [
      "Massa: 250g de farinha de trigo",
      "200g de açúcar, 4 ovos, 100g de manteiga",
      "150g de morangos picados",
      "1 colher de sopa de fermento, 100ml de leite",
      "Recheio: 200g de morangos triturados",
      "1 lata de leite condensado (395g)",
      "Cobertura: 200g de chocolate branco",
      "100ml de creme de leite",
    ],
    instructions: [
      "Massa: Bata a manteiga com o açúcar, adicione os ovos",
      "Adicione a farinha, o fermento e o leite. Incorpore os morangos",
      "Asse em forma untada (22cm) a 180°C por 35 minutos",
      "Deixe esfriar e corte ao meio",
      "Recheio: Misture os morangos triturados com o leite condensado",
      "Recheie o bolo",
      "Cobertura: Derreta o chocolate branco com o creme de leite em banho-maria",
      "Cubra o bolo e decore com morangos",
    ],
    tip: "Use morangos inteiros para decorar. Venda fatias ou bolo inteiro! 🌟",
    suggestedPrice: "Fatias: R$ 8-12 | Bolo inteiro: R$ 70-90",
    difficulty: "Difícil",
    time: "1h 30min",
  },
  {
    id: "10",
    name: "Brigadeiro de Morango",
    category: "frutas",
    fruitType: "morango",
    image: "🍬",
    imageUrl: "/images/brigadeiro-morango.jpg",
    description: "Doce inovador com sabor de morango, perfeito para festas ou vendas unitárias.",
    servings: "20 brigadeiros",
    ingredients: [
      "1 lata de leite condensado (395g)",
      "100g de morangos triturados",
      "1 colher de sopa de manteiga",
      "100g de chocolate branco derretido (para cobrir)",
    ],
    instructions: [
      "Em uma panela, misture o leite condensado, os morangos triturados e a manteiga",
      "Cozinhe em fogo baixo, mexendo até desgrudar do fundo (10-15 minutos)",
      "Deixe esfriar",
      "Modele bolinhas e passe no chocolate branco derretido",
      "Coloque em forminhas de papel",
    ],
    tip: "Use granulados coloridos ou pedaços de morango seco para decorar. Produza em grandes quantidades! 💕",
    suggestedPrice: "R$ 2-3 por unidade | Caixas com 10: R$ 20-30",
    difficulty: "Fácil",
    time: "30 minutos",
  },
  {
    id: "banana1",
    name: "Bolo de Banana Caramelizada",
    category: "frutas",
    fruitType: "banana",
    image: "🍌",
    imageUrl: "https://static.itdg.com.br/images/360-240/b16f6fc75e6a154cedea2c14944f16d7/324032-original.jpg",
    description: "Bolo úmido e saboroso com bananas caramelizadas, perfeito para vendas em fatias.",
    servings: "10 porções",
    ingredients: [
      "3 bananas maduras",
      "200g de farinha de trigo",
      "150g de açúcar",
      "100g de manteiga",
      "2 ovos",
      "1 colher de sopa de fermento",
      "100ml de leite",
      "Para caramelizar: 100g de açúcar, 50ml de água",
    ],
    instructions: [
      "Caramelize as bananas com açúcar e água até dourar",
      "Bata a manteiga com açúcar até ficar cremosa",
      "Adicione os ovos, farinha, fermento e leite",
      "Incorpore as bananas caramelizadas",
      "Asse a 180°C por 40 minutos",
    ],
    tip: "Use bananas bem maduras para um sabor mais intenso! Sirva morno para realçar o aroma 🍌",
    suggestedPrice: "Fatias: R$ 6-10 | Bolo inteiro: R$ 45-65",
    difficulty: "Fácil",
    time: "1h",
  },
  {
    id: "banana2",
    name: "Vitamina de Banana Cremosa",
    category: "frutas",
    fruitType: "banana",
    image: "🥤",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbL_G9C5eBBKQrKBuHJjM-geybCpTG75FRNQ&s",
    description: "Vitamina nutritiva e cremosa, ideal para vendas matinais ou lanches saudáveis.",
    servings: "2 copos",
    ingredients: [
      "2 bananas maduras",
      "200ml de leite gelado",
      "1 colher de sopa de mel",
      "1 colher de sopa de aveia",
      "Canela em pó a gosto",
    ],
    instructions: [
      "Bata todos os ingredientes no liquidificador",
      "Bata por 1 minuto até ficar cremoso",
      "Sirva gelado em copos altos",
      "Polvilhe canela por cima",
    ],
    tip: "Adicione gelo para ficar mais refrescante! Use bananas congeladas para textura mais cremosa 🌟",
    suggestedPrice: "R$ 6-10 por copo",
    difficulty: "Fácil",
    time: "5 minutos",
  },
  {
    id: "laranja1",
    name: "Bolo de Laranja Fofinho",
    category: "frutas",
    fruitType: "laranja",
    image: "🍊",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLaLIwQXrWQzyA9P6HSkrXhF3WUEq-votMdQ&s",
    description: "Bolo cítrico e aromático com cobertura de laranja, perfeito para o café da tarde.",
    servings: "12 porções",
    ingredients: [
      "Massa: 250g de farinha de trigo",
      "200g de açúcar, 3 ovos",
      "100ml de suco de laranja",
      "Raspas de 2 laranjas",
      "100g de manteiga, 1 colher de sopa de fermento",
      "Cobertura: 200g de açúcar de confeiteiro",
      "50ml de suco de laranja",
    ],
    instructions: [
      "Bata a manteiga com açúcar até ficar cremosa",
      "Adicione os ovos, suco e raspas de laranja",
      "Misture a farinha e fermento delicadamente",
      "Asse a 180°C por 35 minutos",
      "Cobertura: Misture açúcar de confeiteiro com suco",
      "Cubra o bolo ainda morno",
    ],
    tip: "Use laranjas orgânicas para as raspas! O bolo fica mais saboroso no dia seguinte 🍊",
    suggestedPrice: "Fatias: R$ 5-8 | Bolo inteiro: R$ 40-60",
    difficulty: "Fácil",
    time: "1h",
  },
  {
    id: "laranja2",
    name: "Mousse de Laranja",
    category: "frutas",
    fruitType: "laranja",
    image: "🍊",
    imageUrl:
      "https://anamariabrogui.com.br/assets/uploads/receitas/fotos/usuario-2948-849ab48bb6027e9a74051c75f2424ecc.jpg",
    description: "Mousse leve e refrescante com sabor cítrico, ideal para sobremesas em potes.",
    servings: "6 porções",
    ingredients: [
      "200ml de suco de laranja coado",
      "1 lata de leite condensado",
      "200ml de creme de leite",
      "12g de gelatina incolor",
      "Raspas de laranja para decorar",
    ],
    instructions: [
      "Hidrate a gelatina em água fria por 5 minutos",
      "Dissolva a gelatina em banho-maria",
      "Bata o suco de laranja com leite condensado",
      "Adicione o creme de leite e a gelatina",
      "Despeje em taças e leve à geladeira por 3 horas",
      "Decore com raspas de laranja",
    ],
    tip: "Coe bem o suco para evitar pedacinhos! Decore com gomos de laranja para um visual premium ✨",
    suggestedPrice: "R$ 8-12 por porção",
    difficulty: "Fácil",
    time: "30 min + 3h geladeira",
  },
  {
    id: "laranja3",
    name: "Bolo de Laranja de Liquidificador",
    category: "frutas",
    fruitType: "laranja",
    image: "🍊",
    imageUrl: "https://i.ytimg.com/vi/sWXTnHHqWAw/maxresdefault.jpg",
    description: "Bolo prático e úmido feito no liquidificador, perfeito para vendas rápidas.",
    servings: "10 porções",
    ingredients: [
      "2 laranjas médias com casca (sem sementes)",
      "3 ovos",
      "2 xícaras de açúcar",
      "1 xícara de óleo",
      "2 xícaras de farinha de trigo",
      "1 colher de sopa de fermento em pó",
    ],
    instructions: [
      "Corte as laranjas em pedaços e retire as sementes",
      "No liquidificador, bata as laranjas, ovos, açúcar e óleo",
      "Despeje em uma tigela e adicione a farinha peneirada e o fermento",
      "Mexa delicadamente até incorporar",
      "Leve ao forno preaquecido a 180°C por 35-40 minutos",
    ],
    tip: "Use laranjas doces e maduras para melhor sabor! Retire bem a parte branca da casca para evitar amargor 🍊",
    suggestedPrice: "Fatias: R$ 4-7 | Bolo inteiro: R$ 35-50",
    difficulty: "Fácil",
    time: "50 minutos",
  },
  {
    id: "laranja4",
    name: "Suco Detox de Laranja e Gengibre",
    category: "frutas",
    fruitType: "laranja",
    image: "🥤",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkaEsjM_7M1iTZiEkeisuZIG7NZNOdXsQQZQ&s",
    description: "Bebida saudável e energizante, ideal para vendas matinais ou academias.",
    servings: "2 copos",
    ingredients: ["2 laranjas sem casca", "200ml de água gelada", "1 pedaço pequeno de gengibre (1cm)", "Gelo a gosto"],
    instructions: [
      "Descasque as laranjas e corte em pedaços",
      "Bata todos os ingredientes no liquidificador",
      "Sirva imediatamente, sem coar, para aproveitar as fibras",
    ],
    tip: "Ajuste a quantidade de gengibre ao gosto do cliente! Sirva bem gelado para realçar o sabor 🌟",
    suggestedPrice: "R$ 8-12 por copo",
    difficulty: "Fácil",
    time: "5 minutos",
  },
  {
    id: "laranja5",
    name: "Geleia de Laranja Artesanal",
    category: "frutas",
    fruitType: "laranja",
    image: "🫙",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2FRzXEBW1-yhjR_Un_f227ShjLArGtp0AtA&s",
    description: "Geleia caseira aromática, perfeita para vendas em potes ou acompanhamentos.",
    servings: "500g",
    ingredients: ["4 laranjas grandes", "2 xícaras de açúcar", "Suco de 1 limão"],
    instructions: [
      "Retire a casca de 2 laranjas e corte em tiras finas",
      "Esprema todas as laranjas e misture o suco com as tiras de casca",
      "Coloque em uma panela com o açúcar e o limão",
      "Cozinhe em fogo baixo até engrossar, mexendo sempre",
      "Teste no prato frio para verificar a consistência",
      "Envase em potes esterilizados ainda quente",
    ],
    tip: "Use potes de vidro com rótulos personalizados! A geleia fica mais saborosa após 24 horas 💕",
    suggestedPrice: "Potes 200g: R$ 12-18",
    difficulty: "Médio",
    time: "45 minutos",
  },
  {
    id: "laranja6",
    name: "Pavê de Laranja",
    category: "frutas",
    fruitType: "laranja",
    image: "🥄",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjcNqWJho9s29Wd6WSXqmN_XpsjEGC9_dPrQ&s",
    description: "Sobremesa em camadas refrescante, ideal para vendas em potes ou travessas.",
    servings: "8 porções",
    ingredients: [
      "1 pacote de bolacha maisena",
      "1 lata de leite condensado",
      "1 lata de creme de leite",
      "1 xícara de suco de laranja",
      "Raspas de casca de laranja para decorar",
    ],
    instructions: [
      "Misture o leite condensado, creme de leite e suco de laranja até ficar cremoso",
      "Monte camadas de bolacha e creme em um refratário",
      "Alterne as camadas até terminar os ingredientes",
      "Finalize com raspas de laranja",
      "Leve à geladeira por 2 horas antes de servir",
    ],
    tip: "Use potes transparentes para destacar as camadas! Decore com gomos de laranja frescos ✨",
    suggestedPrice: "Potes 200g: R$ 10-15 | Travessa: R$ 45-65",
    difficulty: "Fácil",
    time: "30 min + 2h geladeira",
  },
  {
    id: "laranja7",
    name: "Pudim de Laranja",
    category: "frutas",
    fruitType: "laranja",
    image: "🍮",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSMdvzvk4P15avdvlfeiFVICCHW-HbUlQhsw&s",
    description: "Pudim cremoso com sabor cítrico, perfeito para sobremesas especiais.",
    servings: "8 porções",
    ingredients: [
      "1 lata de leite condensado",
      "2 medidas (lata) de suco de laranja",
      "3 ovos",
      "Calda: 1 xícara de açúcar para caramelizar",
    ],
    instructions: [
      "Prepare a calda caramelizando o açúcar em uma forma",
      "Bata todos os ingredientes do pudim no liquidificador",
      "Despeje sobre a calda caramelizada",
      "Asse em banho-maria a 180°C por 1 hora",
      "Deixe esfriar antes de desenformar",
    ],
    tip: "Teste com um palito para verificar se está pronto! Geladinho fica ainda mais gostoso 🍮",
    suggestedPrice: "Fatias: R$ 6-10 | Pudim inteiro: R$ 40-60",
    difficulty: "Médio",
    time: "1h 30min",
  },
  {
    id: "laranja8",
    name: "Biscoitos de Laranja",
    category: "frutas",
    fruitType: "laranja",
    image: "🍪",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqr_b3TTiXLdzf2xOwNLfdJU_eC2cJtImEOg&s",
    description: "Biscoitos crocantes e aromáticos, ideais para lanches ou vendas unitárias.",
    servings: "20 biscoitos",
    ingredients: [
      "2 xícaras de farinha de trigo",
      "100g de manteiga",
      "1 xícara de açúcar",
      "1 ovo",
      "Suco e raspas de 1 laranja",
    ],
    instructions: [
      "Misture a manteiga com o açúcar até ficar cremosa",
      "Adicione o ovo, suco e raspas de laranja",
      "Incorpore a farinha até formar uma massa homogênea",
      "Modele os biscoitos e coloque em assadeira untada",
      "Asse por 15 minutos a 180°C ou até dourar",
    ],
    tip: "Embale em saquinhos transparentes com laços! Use cortadores divertidos para atrair crianças 🍪",
    suggestedPrice: "R$ 2-4 por unidade | Pacotes com 6: R$ 12-20",
    difficulty: "Fácil",
    time: "30 minutos",
  },
  {
    id: "laranja9",
    name: "Sorvete Caseiro de Laranja",
    category: "frutas",
    fruitType: "laranja",
    image: "🍨",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ8rw2tSkPfW3ZctKkJ79W9gRKItu2C2odyA&s",
    description: "Sorvete cremoso e refrescante, ideal para vendas em potes ou casquinhas.",
    servings: "1 litro",
    ingredients: ["500ml de suco de laranja natural", "1 lata de leite condensado", "1 lata de creme de leite"],
    instructions: [
      "Bata todos os ingredientes no liquidificador até ficar homogêneo",
      "Leve ao congelador até começar a firmar (2 horas)",
      "Bata novamente para quebrar os cristais de gelo",
      "Volte ao congelador até ficar consistente (mais 4 horas)",
      "Mexa a cada hora para manter a cremosidade",
    ],
    tip: "Sirva em casquinhas ou potes decorados! Use suco fresco para sabor mais intenso 🍨",
    suggestedPrice: "Potes 200ml: R$ 8-15",
    difficulty: "Fácil",
    time: "30 min + 6h congelador",
  },
  {
    id: "laranja10",
    name: "Vitamina de Laranja Energética",
    category: "frutas",
    fruitType: "laranja",
    image: "🥤",
    imageUrl: "https://static.itdg.com.br/images/1200-630/vitamina-de-laranja.jpg",
    description: "Bebida nutritiva e energizante, perfeita para cafés da manhã ou pós-treino.",
    servings: "2 copos",
    ingredients: [
      "3 laranjas espremidas",
      "1 banana madura",
      "200ml de leite gelado",
      "1 colher de sopa de mel",
      "Gelo a gosto",
    ],
    instructions: [
      "Esprema as laranjas e reserve o suco",
      "Bata no liquidificador o suco, banana, leite e mel",
      "Adicione gelo e bata até ficar cremoso",
      "Sirva imediatamente em copos altos",
    ],
    tip: "Decore com rodelas de laranja na borda do copo! Adicione aveia para versão fitness 🌟",
    suggestedPrice: "R$ 8-12 por copo",
    difficulty: "Fácil",
    time: "5 minutos",
  },
  {
    id: "banana3",
    name: "Pão de Banana (Banana Bread)",
    category: "frutas",
    fruitType: "banana",
    image: "🍞",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9j086ms1Ln-5BXGDPu1R5fu5em1ueU5REtg&s",
    description: "Pão úmido e aromático, perfeito para cafés ou vendas em fatias.",
    servings: "12 fatias",
    ingredients: [
      "4 bananas maduras (400g amassadas)",
      "2 xícaras (250g) de farinha de trigo",
      "1 colher de chá de bicarbonato de sódio",
      "1/2 colher de chá de sal",
      "1 colher de chá de canela em pó",
      "1/2 xícara (100g) de açúcar mascavo",
      "1/3 xícara (80g) de manteiga derretida",
      "2 ovos",
      "1 colher de chá de extrato de baunilha",
    ],
    instructions: [
      "Preaqueça o forno a 180°C e unte uma forma de pão (23x13cm)",
      "Amasse as bananas com um garfo até formar um purê",
      "Em uma tigela, misture farinha, bicarbonato, sal e canela",
      "Em outra tigela, bata o açúcar, a manteiga derretida, os ovos e a baunilha. Adicione o purê de banana",
      "Combine os ingredientes secos com os úmidos, mexendo até incorporar (não misture demais)",
      "Despeje na forma e asse por 60-70 minutos, até um palito sair limpo",
      "Deixe esfriar por 20 minutos antes de desenformar",
    ],
    tip: "Use bananas bem maduras (quase pretas) para sabor intenso e menor custo. Corte em fatias grossas e embale em papel manteiga! 🍞",
    suggestedPrice: "Fatias: R$ 5-8 | Pão inteiro: R$ 40-50",
    difficulty: "Fácil",
    time: "1h 30min",
  },
  {
    id: "banana4",
    name: "Panquecas de Banana",
    category: "frutas",
    fruitType: "banana",
    image: "🥞",
    imageUrl: "https://static.itdg.com.br/images/1200-630/727c2ebfdfd6ddd021821d9cdf417ce9/panqueca-de-banana.jpg",
    description: "Panquecas fofas e saudáveis, ideais para cafés da manhã ou brunch.",
    servings: "8 panquecas",
    ingredients: [
      "2 bananas maduras (200g amassadas)",
      "1 xícara (120g) de farinha de trigo integral",
      "1 colher de chá de fermento em pó",
      "1/2 colher de chá de bicarbonato de sódio",
      "1/4 colher de chá de sal",
      "1 ovo",
      "3/4 xícara (180ml) de leite (pode ser vegetal)",
      "1 colher de sopa de açúcar mascavo",
      "1 colher de chá de canela",
    ],
    instructions: [
      "Amasse as bananas até formar um purê liso",
      "Misture a farinha, fermento, bicarbonato, sal e canela em uma tigela",
      "Em outra tigela, combine o purê de banana, ovo, leite e açúcar",
      "Junte os ingredientes secos aos úmidos, mexendo até formar uma massa homogênea",
      "Aqueça uma frigideira antiaderente com um fio de óleo",
      "Despeje 1/4 xícara de massa por panqueca e cozinhe por 2-3 minutos de cada lado até dourar",
      "Sirva com mel, fatias de banana e nozes",
    ],
    tip: "Use farinha integral para atrair clientes fitness. Empilhe 3 panquecas, regue com mel e decore com rodelas de banana frescas! 🥞",
    suggestedPrice: "Porções de 3 panquecas: R$ 10-15",
    difficulty: "Fácil",
    time: "20 minutos",
  },
  {
    id: "banana5",
    name: "Muffin de Banana com Gotas de Chocolate",
    category: "frutas",
    fruitType: "banana",
    image: "🧁",
    imageUrl:
      "https://anamariabrogui.com.br/assets/uploads/receitas/fotos/usuario-2547-c3c14ed68c15459a719887e155b25be6.jpg",
    description: "Muffins macios e doces, perfeitos para lanches ou vendas unitárias.",
    servings: "12 muffins",
    ingredients: [
      "3 bananas maduras (300g amassadas)",
      "1 3/4 xícaras (220g) de farinha de trigo",
      "2/3 xícara (130g) de açúcar",
      "1/3 xícara (80g) de manteiga derretida",
      "1 ovo",
      "1 colher de chá de fermento em pó",
      "1/2 colher de chá de bicarbonato de sódio",
      "1/4 colher de chá de sal",
      "1/2 xícara (100g) de gotas de chocolate",
    ],
    instructions: [
      "Preaqueça o forno a 180°C e prepare uma forma de muffins com forminhas de papel",
      "Amasse as bananas. Misture com açúcar, manteiga e ovo em uma tigela",
      "Em outra tigela, combine farinha, fermento, bicarbonato e sal",
      "Junte os ingredientes secos aos úmidos, misturando até incorporar",
      "Adicione as gotas de chocolate",
      "Divida a massa nas forminhas (2/3 cheias) e asse por 20-25 minutos, até dourar",
    ],
    tip: "Use forminhas coloridas e polvilhe açúcar de confeiteiro para um visual atraente. Substitua gotas por chocolate picado para economizar! 🧁",
    suggestedPrice: "R$ 4-6 por unidade",
    difficulty: "Fácil",
    time: "35 minutos",
  },
  {
    id: "banana6",
    name: "Smoothie de Banana com Manteiga de Amendoim",
    category: "frutas",
    fruitType: "banana",
    image: "🥤",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhCKnkFlAKcnx2ZZKUpExRst4a9r__tLm1LA&s",
    description: "Bebida cremosa e nutritiva, ideal para academias ou cafés.",
    servings: "2 copos de 300ml",
    ingredients: [
      "2 bananas maduras (200g)",
      "2 colheres de sopa de manteiga de amendoim",
      "1 xícara (240ml) de leite (pode ser vegetal)",
      "1 colher de sopa de mel",
      "1/2 colher de chá de canela",
      "Gelo (opcional)",
    ],
    instructions: [
      "Descasque e corte as bananas em pedaços",
      "Coloque todos os ingredientes no liquidificador",
      "Bata por 1 minuto até ficar cremoso",
      "Sirva gelado em copos altos",
    ],
    tip: "Decore com uma pitada de canela e um fio de mel na borda do copo. Use leite vegetal econômico e manteiga de amendoim a granel! 🥤",
    suggestedPrice: "R$ 8-12 por copo",
    difficulty: "Fácil",
    time: "5 minutos",
  },
  {
    id: "banana7",
    name: "Bolo de Banana com Canela",
    category: "frutas",
    fruitType: "banana",
    image: "🍰",
    imageUrl: "https://assets.unileversolutions.com/recipes-v2/67407.jpg",
    description: "Bolo fofinho e aromático, ideal para vendas inteiras ou em fatias.",
    servings: "10 fatias",
    ingredients: [
      "3 bananas maduras (300g amassadas)",
      "2 xícaras (250g) de farinha de trigo",
      "1 xícara (200g) de açúcar",
      "1/2 xícara (120g) de manteiga derretida",
      "2 ovos",
      "1 colher de chá de fermento em pó",
      "1 colher de chá de canela",
      "1/2 colher de chá de bicarbonato de sódio",
      "1/4 colher de chá de sal",
    ],
    instructions: [
      "Preaqueça o forno a 180°C e unte uma forma de bolo (23x13cm)",
      "Amasse as bananas. Misture com açúcar, manteiga e ovos em uma tigela",
      "Combine farinha, fermento, bicarbonato, canela e sal",
      "Junte aos ingredientes úmidos",
      "Despeje na forma e asse por 40-50 minutos, até um palito sair limpo",
      "Deixe esfriar por 15 minutos",
    ],
    tip: "Polvilhe açúcar de confeiteiro ou adicione uma cobertura simples de cream cheese. Use bananas maduras e farinha comum para baixo custo! 🍰",
    suggestedPrice: "Fatias: R$ 6-10 | Bolo inteiro: R$ 50-70",
    difficulty: "Fácil",
    time: "1h",
  },
  {
    id: "banana8",
    name: "Cookies de Banana com Aveia",
    category: "frutas",
    fruitType: "banana",
    image: "🍪",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnRu_z-3PB1S1Y2BkMJUQ7EzU2nFA15B7XeA&s",
    description: "Cookies saudáveis e crocantes, perfeitos para lanches rápidos.",
    servings: "15 cookies",
    ingredients: [
      "2 bananas maduras (200g amassadas)",
      "1 1/2 xícaras (150g) de aveia em flocos",
      "1/4 xícara (60g) de manteiga de amendoim",
      "1/4 xícara (50g) de açúcar mascavo",
      "1/2 colher de chá de canela",
      "1/4 xícara (50g) de gotas de chocolate (opcional)",
    ],
    instructions: [
      "Preaqueça o forno a 180°C e forre uma assadeira com papel manteiga",
      "Amasse as bananas e misture com aveia, manteiga de amendoim, açúcar e canela",
      "Adicione as gotas de chocolate, se usar",
      "Forme bolinhas e achate-as na assadeira",
      "Asse por 15-20 minutos, até dourar",
      "Deixe esfriar antes de armazenar",
    ],
    tip: "Embale em saquinhos transparentes com laços para um visual atraente. Use aveia a granel e omita chocolate para reduzir custos! 🍪",
    suggestedPrice: "R$ 3-5 por unidade | R$ 15-20 por 5",
    difficulty: "Fácil",
    time: "30 minutos",
  },
  {
    id: "banana9",
    name: "Sorvete de Banana (Nice Cream)",
    category: "frutas",
    fruitType: "banana",
    image: "🍨",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEGWoNbCoH4KKwMmKBQEVpBGfms9MlYApExw&s",
    description: "Sobremesa vegana e saudável, ideal para vendas em potes ou casquinhas.",
    servings: "4 porções",
    ingredients: [
      "4 bananas maduras (400g, congeladas)",
      "1/4 xícara (60ml) de leite vegetal",
      "1 colher de sopa de mel ou maple syrup (opcional)",
      "1/2 colher de chá de baunilha",
    ],
    instructions: [
      "Congele bananas descascadas e cortadas por pelo menos 6 horas",
      "Coloque as bananas congeladas, leite vegetal, mel e baunilha no processador ou liquidificador",
      "Bata até formar um creme liso",
      "Sirva imediatamente como sorvete soft ou congele por 1 hora para uma textura mais firme",
    ],
    tip: "Sirva em casquinhas ou potes com pedaços de banana e nozes picadas. Bananas congeladas são baratas e rendem muito! 🍨",
    suggestedPrice: "Porções de 150g: R$ 8-12",
    difficulty: "Fácil",
    time: "10 min + 6h congelador",
  },
  {
    id: "banana10",
    name: "Torta de Banana com Caramelo",
    category: "frutas",
    fruitType: "banana",
    image: "🥧",
    imageUrl: "https://i.ytimg.com/vi/PKxDOlh4kN4/maxresdefault.jpg",
    description: "Torta cremosa com toque caramelizado, ideal para sobremesas sofisticadas.",
    servings: "8 porções",
    ingredients: [
      "Base: 200g de biscoito maisena, 100g de manteiga derretida",
      "Recheio: 4 bananas maduras (fatiadas), 1 lata de leite condensado (395g), 200ml de creme de leite",
      "Cobertura: 1/2 xícara (100g) de açúcar, 2 colheres de sopa de manteiga, 1/4 xícara (60ml) de creme de leite",
    ],
    instructions: [
      "Base: Triture os biscoitos, misture com a manteiga e forre uma forma de aro removível (22cm). Asse por 10 minutos a 180°C",
      "Recheio: Cozinhe o leite condensado com o creme de leite em fogo baixo por 10 minutos até engrossar",
      "Despeje sobre a base e cubra com fatias de banana",
      "Cobertura: Derreta o açúcar até formar um caramelo dourado",
      "Adicione a manteiga e o creme de leite, mexendo até ficar liso",
      "Cubra a torta e leve à geladeira por 3 horas",
    ],
    tip: "Decore com rodelas de banana caramelizada para um visual premium. Use biscoitos baratos e bananas da estação! 🥧",
    suggestedPrice: "Fatias: R$ 8-12 | Torta inteira: R$ 60-80",
    difficulty: "Médio",
    time: "1h + 3h geladeira",
  },
  {
    id: "banana11",
    name: "Banana Assada com Canela",
    category: "frutas",
    fruitType: "banana",
    image: "🍌",
    imageUrl: "https://img.cybercook.com.br/receitas/234/banana-assada-com-canela-1.jpeg",
    description: "Sobremesa simples e quente, perfeita para vendas rápidas.",
    servings: "4 porções",
    ingredients: [
      "4 bananas maduras (com casca)",
      "2 colheres de sopa de açúcar mascavo",
      "1 colher de chá de canela",
      "2 colheres de sopa de manteiga",
    ],
    instructions: [
      "Preaqueça o forno a 200°C",
      "Corte as bananas ao meio (com casca) e coloque em uma assadeira",
      "Polvilhe açúcar mascavo e canela",
      "Coloque um pedaço de manteiga sobre cada metade",
      "Asse por 15-20 minutos, até o açúcar caramelizar",
      "Sirva quente",
    ],
    tip: "Sirva com uma bola de sorvete de creme para contraste. Ingredientes baratos e preparo rápido! 🍌",
    suggestedPrice: "R$ 6-10 por porção",
    difficulty: "Fácil",
    time: "25 minutos",
  },
  {
    id: "banana12",
    name: "Barrinhas de Banana com Chocolate",
    category: "frutas",
    fruitType: "banana",
    image: "🍫",
    imageUrl: "https://guiadacozinha.com.br/wp-content/uploads/2030/11/barrinha-de-banana-com-chocolate.jpg",
    description: "Barrinhas energéticas e práticas, ideais para lanches ou vendas fitness.",
    servings: "12 barrinhas",
    ingredients: [
      "3 bananas maduras (300g amassadas)",
      "2 xícaras (200g) de aveia em flocos",
      "1/4 xícara (60g) de manteiga de amendoim",
      "1/2 xícara (100g) de gotas de chocolate",
      "1/4 xícara (60ml) de mel",
    ],
    instructions: [
      "Preaqueça o forno a 180°C e forre uma forma quadrada (20x20cm) com papel manteiga",
      "Amasse as bananas e misture com aveia, manteiga de amendoim, mel e gotas de chocolate",
      "Espalhe a mistura na forma, pressionando bem",
      "Asse por 20-25 minutos até dourar",
      "Deixe esfriar completamente antes de cortar em barrinhas",
    ],
    tip: "Embale individualmente em filme plástico com etiquetas personalizadas. Use aveia a granel e chocolate econômico! 🍫",
    suggestedPrice: "R$ 4-6 por barrinha",
    difficulty: "Fácil",
    time: "35 minutos",
  },
  // Receitas de Bolos Gourmet
  {
    id: "bolo1",
    name: "Bolo de Especiarias com Creme de Canela",
    category: "bolos",
    image: "🌟",
    imageUrl: "https://anamariareceitas.com.br/wp-content/uploads/2022/11/Bolo-de-especiarias.jpg",
    description: "Bolo aromático com especiarias e creme de canela, perfeito para ocasiões especiais.",
    servings: "10 porções",
    ingredients: [
      "2 xíc. de farinha de trigo",
      "1 xíc. de açúcar mascavo",
      "½ xíc. de mel",
      "½ xíc. de manteiga",
      "3 ovos",
      "½ xíc. de leite",
      "1 colher (chá) de canela",
      "½ colher (chá) de cravo",
      "½ colher (chá) de noz-moscada",
      "1 colher (sopa) de fermento",
      "Creme: 200g de cream cheese, ½ xíc. de açúcar de confeiteiro, 1 colher (chá) de canela",
    ],
    instructions: [
      "Misture farinha, açúcar, especiarias e fermento",
      "Adicione mel, manteiga, ovos e leite",
      "Asse a 180°C por 35-40 min",
      "Bata cream cheese, açúcar e canela",
      "Cubra o bolo",
    ],
    tip: "As especiarias ficam mais aromáticas se torradas levemente antes de usar! 🌟",
    suggestedPrice: "Fatias: R$ 8-12 | Bolo inteiro: R$ 60-80",
    difficulty: "Médio",
    time: "1h",
  },
  {
    id: "bolo2",
    name: "Bolo de Chocolate com Mousse de Maracujá",
    category: "bolos",
    image: "🍫",
    imageUrl: "https://guiadacozinha.com.br/wp-content/uploads/2019/11/bolo-mousse-maracuja.jpg",
    description: "Combinação perfeita entre chocolate e maracujá, ideal para vendas sofisticadas.",
    servings: "12 porções",
    ingredients: [
      "2 xíc. de farinha de trigo",
      "1 xíc. de cacau em pó",
      "1 ½ xíc. de açúcar",
      "½ xíc. de óleo",
      "3 ovos",
      "1 xíc. de leite",
      "1 colher (sopa) de fermento",
      "Mousse: 1 lata de leite condensado, ½ xíc. de suco de maracujá, 1 xíc. de creme de leite",
    ],
    instructions: [
      "Misture farinha, cacau, açúcar e fermento",
      "Adicione óleo, ovos e leite",
      "Asse a 180°C por 35 min",
      "Misture leite condensado, suco e creme de leite",
      "Refrigere por 2h e cubra o bolo",
    ],
    tip: "Use maracujá bem azedinho para contrastar com o chocolate! 🍫",
    suggestedPrice: "Fatias: R$ 10-15 | Bolo inteiro: R$ 80-100",
    difficulty: "Médio",
    time: "1h + 2h geladeira",
  },
  {
    id: "bolo3",
    name: "Bolo de Baunilha com Recheio de Framboesa e Buttercream",
    category: "bolos",
    image: "🍰",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS75zq2V0ExIXa5EhlLULIKClL2TvWoVhsPWw&s",
    description: "Bolo elegante com sabor clássico e recheio sofisticado, perfeito para festas.",
    servings: "12 porções",
    ingredients: [
      "2 xíc. de farinha de trigo",
      "1 ½ xíc. de açúcar",
      "½ xíc. de manteiga",
      "3 ovos",
      "¾ xíc. de leite",
      "1 colher (sopa) de extrato de baunilha",
      "1 colher (sopa) de fermento",
      "Recheio: 1 xíc. de geleia de framboesa",
      "Buttercream: 200g de manteiga, 2 xíc. de açúcar de confeiteiro, 1 colher (chá) de baunilha",
    ],
    instructions: [
      "Misture farinha, açúcar e fermento",
      "Adicione manteiga, ovos, leite e baunilha",
      "Asse a 180°C por 30-35 min",
      "Corte e recheie com geleia",
      "Bata manteiga, açúcar de confeiteiro e baunilha para o buttercream",
      "Cubra o bolo",
    ],
    tip: "Use geleia de framboesa de qualidade para um sabor mais intenso! 🍰",
    suggestedPrice: "Fatias: R$ 12-18 | Bolo inteiro: R$ 90-120",
    difficulty: "Difícil",
    time: "1h 30min",
  },
  {
    id: "bolo4",
    name: "Bolo de Laranja com Calda de Cointreau",
    category: "bolos",
    image: "🍊",
    imageUrl:
      "https://i0.wp.com/aluminiocincoestrelas.com.br/wp-content/uploads/2021/06/maxresdefault.jpg?fit=1280%2C720&ssl=1",
    description: "Bolo cítrico sofisticado com calda alcoólica, ideal para eventos especiais.",
    servings: "10 porções",
    ingredients: [
      "2 xíc. de farinha de trigo",
      "1 ½ xíc. de açúcar",
      "½ xíc. de manteiga",
      "3 ovos",
      "¾ xíc. de suco de laranja",
      "Raspas de 1 laranja",
      "1 colher (sopa) de fermento",
      "Calda: ½ xíc. de suco de laranja, ¼ xíc. de licor Cointreau, ½ xíc. de açúcar",
    ],
    instructions: [
      "Bata manteiga, açúcar, ovos, suco e raspas",
      "Adicione farinha e fermento",
      "Asse a 180°C por 35-40 min",
      "Aqueça suco, licor e açúcar até dissolver",
      "Despeje sobre o bolo quente",
    ],
    tip: "Substitua o Cointreau por licor de laranja mais barato se necessário! 🍊",
    suggestedPrice: "Fatias: R$ 10-15 | Bolo inteiro: R$ 70-90",
    difficulty: "Médio",
    time: "1h",
  },
  {
    id: "bolo5",
    name: "Bolo de Pistache com Ganache de Chocolate Amargo",
    category: "bolos",
    image: "🥜",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnpDOG3Qou2H40D7e-X_7Yo1GogdOs5BnHZw&s",
    description: "Bolo sofisticado com sabor único de pistache e ganache amargo.",
    servings: "10 porções",
    ingredients: [
      "1 xíc. de pistache moído",
      "1 ½ xíc. de farinha de trigo",
      "1 xíc. de açúcar",
      "½ xíc. de manteiga",
      "3 ovos",
      "½ xíc. de leite",
      "1 colher (chá) de fermento",
      "Ganache: 200g de chocolate amargo, ½ xíc. de creme de leite",
    ],
    instructions: [
      "Misture pistache, farinha, açúcar e fermento",
      "Adicione manteiga, ovos e leite",
      "Asse a 180°C por 35 min",
      "Derreta chocolate com creme de leite e cubra o bolo",
    ],
    tip: "Moa os pistaches na hora para preservar o sabor! 🥜",
    suggestedPrice: "Fatias: R$ 15-20 | Bolo inteiro: R$ 100-130",
    difficulty: "Difícil",
    time: "1h",
  },
  {
    id: "bolo6",
    name: "Bolo de Coco com Recheio de Doce de Leite",
    category: "bolos",
    image: "🥥",
    imageUrl:
      "https://anamariabrogui.com.br/assets/uploads/receitas/fotos/usuario-2302-91b240b9d0fc809021a16c0b92ee87ac.JPG",
    description: "Bolo tropical com recheio cremoso, perfeito para vendas no verão.",
    servings: "12 porções",
    ingredients: [
      "2 xíc. de farinha de trigo",
      "1 xíc. de açúcar",
      "½ xíc. de óleo de coco",
      "3 ovos",
      "1 xíc. de leite de coco",
      "½ xíc. de coco ralado",
      "1 colher (sopa) de fermento",
      "Recheio: 1 lata de doce de leite",
      "Cobertura: 1 xíc. de creme de leite fresco batido, coco ralado",
    ],
    instructions: [
      "Misture farinha, açúcar, coco ralado e fermento",
      "Adicione óleo, ovos e leite de coco",
      "Asse a 180°C por 35 min",
      "Corte ao meio e recheie com doce de leite",
      "Cubra com creme de leite batido e coco ralado",
    ],
    tip: "Use coco fresco ralado para um sabor mais intenso! 🥥",
    suggestedPrice: "Fatias: R$ 8-12 | Bolo inteiro: R$ 60-80",
    difficulty: "Médio",
    time: "1h",
  },
  {
    id: "bolo7",
    name: "Bolo de Café com Nozes e Caramelo Salgado",
    category: "bolos",
    image: "☕",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4EDJ0kuhD-N9ywobZ5Ie8u5KQvbWZrkiVoQ&s",
    description: "Bolo sofisticado com sabor de café e toque salgado do caramelo.",
    servings: "10 porções",
    ingredients: [
      "2 xíc. de farinha de trigo",
      "1 xíc. de açúcar mascavo",
      "½ xíc. de óleo",
      "2 ovos",
      "½ xíc. de café forte (frio)",
      "½ xíc. de leite",
      "1 xíc. de nozes picadas",
      "1 colher (sopa) de fermento",
      "Caramelo: 1 xíc. de açúcar, ½ xíc. de creme de leite, 1 pitada de sal",
    ],
    instructions: [
      "Misture farinha, açúcar, nozes e fermento",
      "Adicione óleo, ovos, café e leite",
      "Asse a 180°C por 40 min",
      "Para o caramelo, derreta açúcar, adicione creme de leite e sal",
      "Cubra o bolo",
    ],
    tip: "Use café expresso forte para intensificar o sabor! ☕",
    suggestedPrice: "Fatias: R$ 10-15 | Bolo inteiro: R$ 70-90",
    difficulty: "Médio",
    time: "1h 15min",
  },
  {
    id: "bolo8",
    name: "Bolo de Limão Siciliano com Merengue Suíço",
    category: "bolos",
    image: "🍋",
    imageUrl:
      "https://i.ytimg.com/vi/cdSCcConWLM/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD5aMQNdVX6uqIknncBDv3e_s-3cQ",
    description: "Bolo cítrico elegante com merengue profissional, ideal para ocasiões especiais.",
    servings: "10 porções",
    ingredients: [
      "2 xíc. de farinha de trigo",
      "1 ½ xíc. de açúcar",
      "½ xíc. de manteiga",
      "3 ovos",
      "½ xíc. de suco de limão siciliano",
      "Raspas de 2 limões",
      "½ xíc. de leite",
      "1 colher (sopa) de fermento",
      "Merengue: 3 claras, ¾ xíc. de açúcar",
    ],
    instructions: [
      "Bata manteiga e açúcar, adicione ovos, suco, raspas, leite, farinha e fermento",
      "Asse a 180°C por 30-35 min",
      "Para o merengue, aqueça claras e açúcar em banho-maria até 70°C",
      "Bata até picos firmes",
      "Decore com maçarico",
    ],
    tip: "Use limão siciliano para um aroma mais intenso! 🍋",
    suggestedPrice: "Fatias: R$ 12-18 | Bolo inteiro: R$ 80-110",
    difficulty: "Difícil",
    time: "1h 30min",
  },
  {
    id: "bolo9",
    name: "Bolo de Amêndoas com Ganache de Chocolate Branco",
    category: "bolos",
    image: "🤍",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5zRz-qrAbgy6xREXv7vUVu9QNic0hPIt6Pw&s",
    description: "Bolo delicado com sabor de amêndoas e ganache suave de chocolate branco.",
    servings: "10 porções",
    ingredients: [
      "1 xíc. de farinha de amêndoas",
      "1 xíc. de farinha de trigo",
      "1 xíc. de açúcar",
      "3 ovos",
      "½ xíc. de manteiga derretida",
      "½ xíc. de leite",
      "1 colher (chá) de fermento",
      "1 colher (chá) de extrato de amêndoas",
      "Ganache: 200g de chocolate branco, ½ xíc. de creme de leite",
    ],
    instructions: [
      "Misture farinhas, açúcar e fermento",
      "Adicione ovos, manteiga, leite e extrato",
      "Asse a 180°C por 35 min em forma untada",
      "Derreta o chocolate branco com creme de leite em banho-maria",
      "Cubra o bolo resfriado",
    ],
    tip: "Farinha de amêndoas pode ser substituída por amêndoas moídas! 🤍",
    suggestedPrice: "Fatias: R$ 12-16 | Bolo inteiro: R$ 80-100",
    difficulty: "Médio",
    time: "1h",
  },
  {
    id: "bolo10",
    name: "Bolo Red Velvet com Cream Cheese",
    category: "bolos",
    image: "❤️",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu06TS_gV0P59Q8rlmu1W9O_DHrFd6YcnJ4Q&s",
    description: "Clássico americano com cor vibrante e cobertura cremosa, perfeito para festas.",
    servings: "12 porções",
    ingredients: [
      "2 ½ xíc. de farinha de trigo",
      "1 ½ xíc. de açúcar",
      "1 xíc. de óleo",
      "1 xíc. de leitelho (ou leite com 1 colher de vinagre)",
      "2 ovos",
      "2 colheres (sopa) de corante vermelho",
      "1 colher (chá) de essência de baunilha",
      "1 colher (chá) de bicarbonato",
      "1 colher (sopa) de vinagre",
      "1 colher (sopa) de cacau em pó",
      "Recheio e cobertura: 400g de cream cheese, 1 xíc. de açúcar de confeiteiro, 100g de manteiga, 1 colher (chá) de baunilha",
    ],
    instructions: [
      "Misture os secos (farinha, açúcar, cacau)",
      "Bata os líquidos (óleo, leitelho, ovos, corante, baunilha)",
      "Combine as misturas, adicione bicarbonato e vinagre",
      "Asse em forma untada (180°C, 30-35 min)",
      "Para a cobertura, bata cream cheese, manteiga, açúcar de confeiteiro e baunilha",
      "Cubra o bolo frio",
    ],
    tip: "O segredo está na reação do bicarbonato com o vinagre! ❤️",
    suggestedPrice: "Fatias: R$ 10-15 | Bolo inteiro: R$ 80-110",
    difficulty: "Médio",
    time: "1h 15min",
  },
  // Receitas originais mantidas
  {
    id: "11",
    name: "Bolo de Chocolate Fofinho",
    category: "bolos",
    image: "🍫",
    ingredients: [
      "2 xícaras de farinha",
      "1 xícara de açúcar",
      "1/2 xícara de chocolate em pó",
      "3 ovos",
      "1 xícara de leite",
    ],
    instructions: [
      "Pré-aqueça o forno a 180°C",
      "Misture os ingredientes secos",
      "Bata os ovos e adicione o leite",
      "Misture tudo delicadamente",
      "Asse por 40 minutos",
    ],
    tip: "O segredo é não bater demais a massa! Misture apenas até incorporar os ingredientes ✨",
    suggestedPrice: "R$ 25,00 - R$ 35,00",
    difficulty: "Médio",
    time: "1h 20min",
  },
  // Receitas de Geladinhos
  {
    id: "gel1",
    name: "Geladinho de Leite Ninho com Nutella",
    category: "geladinhos",
    image: "🧊",
    description: "Combinação irresistível de leite ninho cremoso com Nutella, o favorito das crianças e adultos.",
    servings: "10 unidades",
    ingredients: [
      "1 lata de leite condensado (395g)",
      "1 caixinha de creme de leite (200g)",
      "1 xíc. de leite",
      "4 colheres (sopa) de leite em pó",
      "½ xíc. de Nutella",
    ],
    instructions: [
      "Bata no liquidificador o leite condensado, creme de leite, leite e leite em pó até ficar homogêneo",
      "Coloque 2 colheres (sopa) de Nutella no fundo de cada saquinho de geladinho",
      "Complete com a mistura e amarre bem",
      "Congele por 6-8 horas",
    ],
    tip: "Destaque o sabor cremoso e a combinação irresistível! Use saquinhos transparentes para mostrar as camadas 🍫",
    suggestedPrice: "R$ 3-5 por unidade",
    difficulty: "Fácil",
    time: "15 min + 6h congelador",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkcdUGKUIknT8o1hybK9jhmH597d9VsxmPTg&s",
  },
  {
    id: "gel2",
    name: "Geladinho de Morango com Leite Condensado",
    category: "geladinhos",
    image: "🍓",
    description: "Sabor natural de morango com cremosidade do leite condensado, refrescante e saudável.",
    servings: "12 unidades",
    ingredients: [
      "500g de morangos frescos",
      "1 lata de leite condensado",
      "1 xíc. de leite",
      "1 colher (sopa) de suco de limão",
    ],
    instructions: [
      "Bata os morangos, leite condensado, leite e suco de limão no liquidificador",
      "Coe para remover sementes (opcional, para textura mais lisa)",
      "Despeje nos saquinhos, amarre e congele por 6 horas",
    ],
    tip: "Aposte em embalagens coloridas e venda como 'frescor natural'! Use morangos da estação para reduzir custos 🍓",
    suggestedPrice: "R$ 3-4 por unidade",
    difficulty: "Fácil",
    time: "10 min + 6h congelador",
    imageUrl: "https://cdn0.tudoreceitas.com/pt/posts/5/4/2/geladinho_gourmet_de_morango_8245_orig.jpg",
  },
  {
    id: "gel3",
    name: "Geladinho de Maracujá com Chocolate",
    category: "geladinhos",
    image: "🥭",
    description: "Contraste perfeito entre o azedinho do maracujá e a doçura do chocolate.",
    servings: "10 unidades",
    ingredients: [
      "1 xíc. de suco concentrado de maracujá",
      "1 lata de leite condensado",
      "1 caixinha de creme de leite",
      "100g de chocolate meio amargo derretido",
    ],
    instructions: [
      "Bata o suco, leite condensado e creme de leite no liquidificador",
      "Despeje uma colher de chocolate derretido no fundo dos saquinhos",
      "Complete com a mistura de maracujá, amarre e congele por 6-8 horas",
    ],
    tip: "Divulgue como sobremesa 'azedinha e doce'! O contraste de sabores é irresistível 🍫",
    suggestedPrice: "R$ 3,50-5 por unidade",
    difficulty: "Fácil",
    time: "15 min + 6h congelador",
    imageUrl:
      "https://i.ytimg.com/vi/9EmXSjueXBQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLB4mkoEowpjWNTe6RLkQ52TWePE7g",
  },
  {
    id: "gel4",
    name: "Geladinho Cremoso de Coco",
    category: "geladinhos",
    image: "🥥",
    description: "Sabor tropical cremoso, perfeito para dias quentes e vendas em praias.",
    servings: "10 unidades",
    ingredients: [
      "1 xíc. de leite de coco",
      "1 lata de leite condensado",
      "½ xíc. de creme de leite",
      "½ xíc. de coco ralado",
    ],
    instructions: [
      "Bata todos os ingredientes no liquidificador até ficar homogêneo",
      "Despeje nos saquinhos, amarre e congele por 6 horas",
    ],
    tip: "Ofereça como opção tropical, ideal para praias ou eventos! Use coco fresco para sabor mais intenso 🥥",
    suggestedPrice: "R$ 3-4 por unidade",
    difficulty: "Fácil",
    time: "10 min + 6h congelador",
    imageUrl: "https://i.ytimg.com/vi/ZXBQJEyHBTQ/maxresdefault.jpg",
  },
  {
    id: "gel5",
    name: "Geladinho de Iogurte com Frutas Vermelhas",
    category: "geladinhos",
    image: "🫐",
    description: "Opção saudável com iogurte natural e frutas vermelhas, ideal para o público fitness.",
    servings: "12 unidades",
    ingredients: [
      "2 potes de iogurte natural (340g)",
      "1 xíc. de frutas vermelhas (morango, framboesa ou amora)",
      "½ xíc. de açúcar",
      "½ xíc. de leite",
    ],
    instructions: [
      "Bata iogurte, frutas, açúcar e leite no liquidificador",
      "Despeje nos saquinhos, amarre e congele por 6-8 horas",
    ],
    tip: "Aposte no apelo saudável para academias ou escritórios! Destaque as propriedades nutritivas 🫐",
    suggestedPrice: "R$ 3,50-5 por unidade",
    difficulty: "Fácil",
    time: "10 min + 6h congelador",
    imageUrl:
      "https://i.ytimg.com/vi/6TytdIse7Mw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAS-GQrY7nzDRmdp2HT891_iCFJsQ",
  },
  {
    id: "gel6",
    name: "Geladinho de Chocolate com Brigadeiro",
    category: "geladinhos",
    image: "🍫",
    description: "Dupla dose de chocolate com brigadeiro no fundo, irresistível para os chocólatras.",
    servings: "10 unidades",
    ingredients: [
      "1 xíc. de leite",
      "1 lata de leite condensado",
      "4 colheres (sopa) de chocolate em pó",
      "1 caixinha de creme de leite",
      "Brigadeiro pronto para recheio (100g)",
    ],
    instructions: [
      "Bata leite, leite condensado, chocolate em pó e creme de leite no liquidificador",
      "Coloque 1 colher (sopa) de brigadeiro no fundo dos saquinhos",
      "Complete com a mistura, amarre e congele por 6 horas",
    ],
    tip: "Destaque o brigadeiro como diferencial! Produza o brigadeiro em casa para reduzir custos 🍫",
    suggestedPrice: "R$ 4-6 por unidade",
    difficulty: "Fácil",
    time: "15 min + 6h congelador",
    imageUrl:
      "https://i.ytimg.com/vi/2XZNfv2mZ8Y/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDEeTdeFa11oHe1dL4ZRkPTD6z7Rg",
  },
  {
    id: "gel7",
    name: "Geladinho de Abacaxi com Hortelã",
    category: "geladinhos",
    image: "🍍",
    description: "Combinação refrescante e tropical, perfeita para dias de muito calor.",
    servings: "12 unidades",
    ingredients: [
      "1 abacaxi médio (ou 2 xíc. de suco de abacaxi)",
      "1 lata de leite condensado",
      "½ xíc. de creme de leite",
      "10 folhas de hortelã",
    ],
    instructions: [
      "Bata o abacaxi (ou suco), leite condensado, creme de leite e hortelã no liquidificador",
      "Coe, se preferir textura lisa. Despeje nos saquinhos, amarre e congele por 6 horas",
    ],
    tip: "Ideal para dias quentes, com toque refrescante da hortelã! Use abacaxi maduro para mais doçura 🍍",
    suggestedPrice: "R$ 3-4 por unidade",
    difficulty: "Fácil",
    time: "15 min + 6h congelador",
    imageUrl: "https://i.ytimg.com/vi/mmNwfseJSFM/maxresdefault.jpg",
  },
  {
    id: "gel8",
    name: "Geladinho de Açaí com Banana",
    category: "geladinhos",
    image: "🍇",
    description: "Combinação energética e saudável, ideal para o público fitness e esportivo.",
    servings: "10 unidades",
    ingredients: ["300g de polpa de açaí", "1 banana madura", "½ xíc. de leite condensado", "½ xíc. de leite"],
    instructions: [
      "Bata açaí, banana, leite condensado e leite no liquidificador",
      "Despeje nos saquinhos, amarre e congele por 6-8 horas",
    ],
    tip: "Venda com granola como acompanhamento opcional! Destaque os benefícios energéticos 🍇",
    suggestedPrice: "R$ 4-5 por unidade",
    difficulty: "Fácil",
    time: "10 min + 6h congelador",
    imageUrl: "https://i.ytimg.com/vi/unROn7p6p6M/maxresdefault.jpg",
  },
  {
    id: "gel9",
    name: "Geladinho de Manga com Pedaços",
    category: "geladinhos",
    image: "🥭",
    description: "Sabor tropical intenso com pedacinhos de manga para uma experiência única.",
    servings: "12 unidades",
    ingredients: [
      "2 mangas maduras (ou 2 xíc. de polpa)",
      "1 lata de leite condensado",
      "½ xíc. de creme de leite",
      "½ manga cortada em cubos pequenos",
    ],
    instructions: [
      "Bata a manga, leite condensado e creme de leite no liquidificador",
      "Misture os cubos de manga à mistura. Despeje nos saquinhos, amarre e congele por 6 horas",
    ],
    tip: "Destaque os pedaços de fruta para atrair clientes! Use mangas bem maduras e doces 🥭",
    suggestedPrice: "R$ 3,50-5 por unidade",
    difficulty: "Fácil",
    time: "15 min + 6h congelador",
    imageUrl:
      "https://i.ytimg.com/vi/7KL6rSqsOmI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDAXYVeT6C53LTTJxmRIqmC4jRylg",
  },
  {
    id: "gel10",
    name: "Geladinho de Prestígio",
    category: "geladinhos",
    image: "🥥",
    description: "Sabor clássico do chocolate Prestígio em versão geladinho, sucesso garantido.",
    servings: "10 unidades",
    ingredients: [
      "1 xíc. de leite de coco",
      "1 lata de leite condensado",
      "½ xíc. de coco ralado",
      "100g de chocolate ao leite derretido",
    ],
    instructions: [
      "Bata leite de coco, leite condensado e coco ralado no liquidificador",
      "Coloque 1 colher (sopa) de chocolate derretido no fundo dos saquinhos",
      "Complete com a mistura, amarre e congele por 6-8 horas",
    ],
    tip: "Aposte no sabor clássico de Prestígio! Use chocolate de qualidade para melhor sabor 🥥",
    suggestedPrice: "R$ 4-6 por unidade",
    difficulty: "Fácil",
    time: "15 min + 6h congelador",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScxG6S2L_NWCgEBH3o-FBhp99YvZHP8T5dUQ&s",
  },
]

export default function JujuMobileApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login")
  const [selectedRecipeType, setSelectedRecipeType] = useState<RecipeType | null>(null)
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      setIsLoggedIn(true)
      setCurrentScreen("home")
    }
  }

  const handleRecipeTypeClick = (category: RecipeType) => {
    setSelectedRecipeType(category)
    setCurrentScreen("recipes")
  }

  const handleRecipeClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe)
    setCurrentScreen("recipe-detail")
  }

  const handleNavigation = (screen: Screen) => {
    setCurrentScreen(screen)
    if (screen === "receitas") {
      setSelectedRecipeType(null)
    }
  }

  if (!isLoggedIn) {
    return (
      <LoginScreen
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        handleLogin={handleLogin}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 flex flex-col max-w-md mx-auto">
      {/* Header Fixo */}
      <Header currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />

      {/* Conteúdo Principal */}
      <main className="flex-1 overflow-y-auto pb-20">
        {currentScreen === "home" && <HomeScreen onRecipeTypeClick={handleRecipeTypeClick} />}
        {currentScreen === "receitas" && <ReceitasScreen onRecipeTypeClick={handleRecipeTypeClick} />}
        {currentScreen === "recipes" && selectedRecipeType && (
          <RecipesScreen
            category={selectedRecipeType}
            recipes={recipes.filter((r) => r.category === selectedRecipeType)}
            onRecipeClick={handleRecipeClick}
          />
        )}
        {currentScreen === "recipe-detail" && selectedRecipe && <RecipeDetailScreen recipe={selectedRecipe} />}
        {currentScreen === "support" && <SupportScreen />}
      </main>

      {/* Footer Navegação */}
      <Footer currentScreen={currentScreen} onNavigate={handleNavigation} />
    </div>
  )
}

function LoginScreen({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  handleLogin,
}: {
  email: string
  setEmail: (email: string) => void
  password: string
  setPassword: (password: string) => void
  showPassword: boolean
  setShowPassword: (show: boolean) => void
  handleLogin: (e: React.FormEvent) => void
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 flex items-center justify-center p-4 max-w-md mx-auto">
      <Card className="w-full shadow-xl border-pink-100">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-pink-200 to-rose-300 rounded-full flex items-center justify-center">
            <span className="text-2xl">🧁</span>
          </div>
          <div>
            <CardTitle className="text-xl font-bold text-pink-800 mb-2">Segredinhos da Juju</CardTitle>
            <CardDescription className="text-pink-600 text-sm">Seu cantinho especial de receitas 💕</CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-pink-700 font-medium text-sm">
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-pink-200 focus:border-pink-400 text-sm"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-pink-700 font-medium text-sm">
                Senha
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-pink-200 focus:border-pink-400 pr-10 text-sm"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 text-pink-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white font-medium py-2.5 text-sm"
            >
              Entrar no meu cantinho 💕
            </Button>
          </form>

          <div className="text-center text-xs text-pink-600">
            <Heart className="w-3 h-3 inline mr-1" />
            Feito com carinho pela Juju
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function Header({
  currentScreen,
  setCurrentScreen,
}: { currentScreen: Screen; setCurrentScreen: (screen: Screen) => void }) {
  const showBackButton = currentScreen !== "home"

  return (
    <header className="bg-white/90 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-50 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {showBackButton && (
            <Button variant="ghost" size="sm" onClick={() => setCurrentScreen("home")} className="text-pink-600 p-1">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          )}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">J</span>
            </div>
            <h1 className="text-lg font-bold text-pink-800" style={{ fontFamily: "cursive" }}>
              Receitas
            </h1>
          </div>
        </div>
      </div>
    </header>
  )
}

function HomeScreen({ onRecipeTypeClick }: { onRecipeTypeClick: (RecipeType) => void }) {
  return (
    <div className="p-4 space-y-6">
      {/* Boas-vindas */}
      <Card className="bg-gradient-to-r from-pink-100 to-rose-100 border-pink-200">
        <CardContent className="p-6 text-center">
          <div className="mb-4">
            <img
              src="/images/juju-welcome.png"
              alt="Juju dando boas-vindas"
              className="mx-auto rounded-lg shadow-lg max-w-full h-auto"
              style={{ maxHeight: "200px" }}
            />
          </div>
          <h2 className="text-xl font-bold text-pink-800 mb-3" style={{ fontFamily: "cursive" }}>
            Bem-vinda aos Segredinhos da Juju!
          </h2>
          <p className="text-pink-700 text-sm leading-relaxed">
            Aqui você vai encontrar as minhas receitas favoritas, testadas e aprovadas para encantar e lucrar! 💕
          </p>
        </CardContent>
      </Card>

      {/* Categorias */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-pink-800 text-center">Escolha suas receitas:</h3>

        <div className="space-y-3">
          <Button
            onClick={() => onRecipeTypeClick("frutas")}
            className="w-full h-16 bg-gradient-to-r from-red-100 to-pink-100 hover:from-red-200 hover:to-pink-200 text-pink-800 border border-pink-200"
            variant="outline"
          >
            <div className="flex items-center space-x-4">
              <span className="text-3xl">🍓</span>
              <div className="text-left">
                <div className="font-semibold">Receitas com Frutas</div>
                <div className="text-xs opacity-75">Receitas com morango, banana e laranja</div>
              </div>
            </div>
          </Button>

          <Button
            onClick={() => onRecipeTypeClick("bolos")}
            className="w-full h-16 bg-gradient-to-r from-orange-100 to-yellow-100 hover:from-orange-200 hover:to-yellow-200 text-pink-800 border border-pink-200"
            variant="outline"
          >
            <div className="flex items-center space-x-4">
              <span className="text-3xl">🍰</span>
              <div className="text-left">
                <div className="font-semibold">Receitas de Bolos</div>
                <div className="text-xs opacity-75">Bolos irresistíveis para toda ocasião</div>
              </div>
            </div>
          </Button>

          <Button
            onClick={() => onRecipeTypeClick("geladinhos")}
            className="w-full h-16 bg-gradient-to-r from-blue-100 to-cyan-100 hover:from-blue-200 hover:to-cyan-200 text-pink-800 border border-pink-200"
            variant="outline"
          >
            <div className="flex items-center space-x-4">
              <span className="text-3xl">❄️</span>
              <div className="text-left">
                <div className="font-semibold">Geladinhos</div>
                <div className="text-xs opacity-75">Refrescantes e que vendem muito!</div>
              </div>
            </div>
          </Button>
        </div>
      </div>
    </div>
  )
}

function ReceitasScreen({ onRecipeTypeClick }: { onRecipeTypeClick: (RecipeType) => void }) {
  const categories = [
    {
      id: "frutas" as RecipeType,
      name: "Receitas com Frutas",
      subtitle: "Receitas especiais com morango, banana e laranja",
      icon: "🍓",
      gradient: "from-red-200 via-pink-200 to-rose-300",
      bgPattern: "from-red-50 to-pink-100",
      recipes: ["Torta de Morango", "Cheesecake", "Smoothie", "Pavê"],
      color: "text-red-700",
      border: "border-red-200",
      description: "Sabores naturais que conquistam e refrescam! Perfeitas para dias quentes e vendas no verão 🌞",
    },
    {
      id: "bolos" as RecipeType,
      name: "Receitas de Bolos",
      subtitle: "Bolos irresistíveis para toda ocasião",
      icon: "🍰",
      gradient: "from-orange-200 via-yellow-200 to-amber-300",
      bgPattern: "from-orange-50 to-yellow-100",
      recipes: ["Bolo de Chocolate", "Red Velvet", "Bolo de Cenoura"],
      color: "text-orange-700",
      border: "border-orange-200",
      description: "Clássicos que nunca saem de moda! Ideais para aniversários, festas e encomendas especiais 🎉",
    },
    {
      id: "geladinhos" as RecipeType,
      name: "Geladinhos",
      subtitle: "Refrescantes e que vendem muito!",
      icon: "❄️",
      gradient: "from-blue-200 via-cyan-200 to-teal-300",
      bgPattern: "from-blue-50 to-cyan-100",
      recipes: ["Leite Ninho com Nutella", "Morango", "Prestígio", "Açaí"],
      color: "text-blue-700",
      border: "border-blue-200",
      description: "Os campeões de venda! Baixo custo, alta margem de lucro e todo mundo ama! 💰",
    },
  ]

  return (
    <div className="p-4 space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-pink-800 mb-2" style={{ fontFamily: "cursive" }}>
          ✨ Escolha sua Receita ✨
        </h2>
        <p className="text-pink-600 text-sm opacity-80">Cada categoria foi pensada com carinho para seu sucesso! 💕</p>
      </div>

      <div className="space-y-4">
        {categories.map((category) => (
          <Card
            key={category.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${category.border} border-2`}
            onClick={() => onRecipeTypeClick(category.id)}
          >
            <CardContent className="relative p-6">
              <div className="flex items-start space-x-4">
                <div
                  className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg`}
                >
                  <span className="text-3xl">{category.icon}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className={`text-lg font-bold ${category.color} mb-1`}>{category.name}</h3>

                  <p className="text-sm text-pink-600 mb-3 opacity-90">{category.subtitle}</p>

                  <p className="text-xs text-pink-700 mb-3 leading-relaxed italic">{category.description}</p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {category.recipes.map((recipe, idx) => (
                      <span
                        key={idx}
                        className={`inline-block px-2 py-1 rounded-full text-xs font-medium bg-white/60 ${category.color} border ${category.border}`}
                      >
                        {recipe}
                      </span>
                    ))}
                  </div>

                  <Button
                    size="sm"
                    className={`bg-gradient-to-r ${category.gradient} text-white font-medium shadow-md border-0`}
                  >
                    <span className="mr-2">Explorar Receitas</span>
                    <span>🚀</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {/* Mensagem de Em Breve */}
        <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
          <CardContent className="p-6 text-center">
            <div className="text-3xl mb-3">🔜</div>
            <h3 className="font-semibold text-purple-800 mb-2">Em breve mais receitas!</h3>
            <p className="text-purple-700 text-sm">
              Estamos preparando receitas incríveis de outras frutas, sobremesas especiais e muito mais! Fique ligada
              nas atualizações 💜
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function RecipesScreen({
  category,
  recipes,
  onRecipeClick,
}: {
  category: RecipeType
  recipes: Recipe[]
  onRecipeClick: (Recipe) => void
}) {
  const recipeTypeNames = {
    frutas: "Receitas com Frutas 🍓",
    bolos: "Receitas de Bolos 🍰",
    geladinhos: "Geladinhos ❄️",
  }

  // Se for categoria de frutas, organizar por tipo de fruta
  if (category === "frutas") {
    const morangoRecipes = recipes.filter((r) => r.fruitType === "morango")
    const bananaRecipes = recipes.filter((r) => r.fruitType === "banana")
    const laranjaRecipes = recipes.filter((r) => r.fruitType === "laranja")

    return (
      <div className="p-4 space-y-6">
        <h2 className="text-lg font-bold text-pink-800 text-center mb-4">{recipeTypeNames[category]}</h2>

        {/* Container Receitas de Morango */}
        <Card className="border-red-200 bg-gradient-to-r from-red-50 to-pink-50">
          <CardHeader>
            <CardTitle className="text-lg text-red-700 flex items-center">🍓 Receitas de Morango</CardTitle>
            <CardDescription className="text-red-600">
              {morangoRecipes.length} receitas deliciosas com morango
            </CardDescription>
            <div className="mt-2 flex overflow-x-auto space-x-2 pb-2">
              {morangoRecipes
                .slice(0, 3)
                .map(
                  (recipe) =>
                    recipe.imageUrl && (
                      <img
                        key={recipe.id}
                        src={recipe.imageUrl || "/placeholder.svg"}
                        alt={recipe.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                    ),
                )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {morangoRecipes.map((recipe) => (
                <Card key={recipe.id} className="border-red-100 hover:shadow-lg transition-shadow">
                  <CardContent className="p-3">
                    <div className="flex items-center space-x-3">
                      {recipe.imageUrl ? (
                        <img
                          src={recipe.imageUrl || "/placeholder.svg"}
                          alt={recipe.name}
                          className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                        />
                      ) : (
                        <div className="text-2xl flex-shrink-0">{recipe.image}</div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-red-800 mb-1 text-sm">{recipe.name}</h3>
                        <div className="flex flex-wrap gap-1 mb-2">
                          <Badge variant="secondary" className="text-xs bg-red-100 text-red-700">
                            {recipe.difficulty}
                          </Badge>
                          <Badge variant="secondary" className="text-xs bg-pink-100 text-pink-700">
                            <Clock className="w-3 h-3 mr-1" />
                            {recipe.time}
                          </Badge>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => onRecipeClick(recipe)}
                          className="bg-gradient-to-r from-red-400 to-pink-400 hover:from-red-500 hover:to-pink-500 text-white text-xs"
                        >
                          Ver Receita
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Container Receitas de Banana */}
        <Card className="border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50">
          <CardHeader>
            <CardTitle className="text-lg text-yellow-700 flex items-center">🍌 Receitas de Banana</CardTitle>
            <CardDescription className="text-yellow-600">
              {bananaRecipes.length} receitas nutritivas com banana
            </CardDescription>
            <div className="mt-2 flex overflow-x-auto space-x-2 pb-2">
              {bananaRecipes
                .slice(0, 3)
                .map(
                  (recipe) =>
                    recipe.imageUrl && (
                      <img
                        key={recipe.id}
                        src={recipe.imageUrl || "/placeholder.svg"}
                        alt={recipe.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                    ),
                )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {bananaRecipes.map((recipe) => (
                <Card key={recipe.id} className="border-yellow-100 hover:shadow-lg transition-shadow">
                  <CardContent className="p-3">
                    <div className="flex items-center space-x-3">
                      {recipe.imageUrl ? (
                        <img
                          src={recipe.imageUrl || "/placeholder.svg"}
                          alt={recipe.name}
                          className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                        />
                      ) : (
                        <div className="text-2xl flex-shrink-0">{recipe.image}</div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-yellow-800 mb-1 text-sm">{recipe.name}</h3>
                        <div className="flex flex-wrap gap-1 mb-2">
                          <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-700">
                            {recipe.difficulty}
                          </Badge>
                          <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700">
                            <Clock className="w-3 h-3 mr-1" />
                            {recipe.time}
                          </Badge>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => onRecipeClick(recipe)}
                          className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-white text-xs"
                        >
                          Ver Receita
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Container Receitas de Laranja */}
        <Card className="border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50">
          <CardHeader>
            <CardTitle className="text-lg text-orange-700 flex items-center">🍊 Receitas de Laranja</CardTitle>
            <CardDescription className="text-orange-600">
              {laranjaRecipes.length} receitas cítricas com laranja
            </CardDescription>
            <div className="mt-2 flex overflow-x-auto space-x-2 pb-2">
              {laranjaRecipes
                .slice(0, 3)
                .map(
                  (recipe) =>
                    recipe.imageUrl && (
                      <img
                        key={recipe.id}
                        src={recipe.imageUrl || "/placeholder.svg"}
                        alt={recipe.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                    ),
                )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {laranjaRecipes.map((recipe) => (
                <Card key={recipe.id} className="border-orange-100 hover:shadow-lg transition-shadow">
                  <CardContent className="p-3">
                    <div className="flex items-center space-x-3">
                      {recipe.imageUrl ? (
                        <img
                          src={recipe.imageUrl || "/placeholder.svg"}
                          alt={recipe.name}
                          className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                        />
                      ) : (
                        <div className="text-2xl flex-shrink-0">{recipe.image}</div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-orange-800 mb-1 text-sm">{recipe.name}</h3>
                        <div className="flex flex-wrap gap-1 mb-2">
                          <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700">
                            {recipe.difficulty}
                          </Badge>
                          <Badge variant="secondary" className="text-xs bg-amber-100 text-amber-700">
                            <Clock className="w-3 h-3 mr-1" />
                            {recipe.time}
                          </Badge>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => onRecipeClick(recipe)}
                          className="bg-gradient-to-r from-orange-400 to-amber-400 hover:from-orange-500 hover:to-amber-500 text-white text-xs"
                        >
                          Ver Receita
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Para outras categorias, manter o layout original
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-bold text-pink-800 text-center mb-4">{recipeTypeNames[category]}</h2>

      <div className="space-y-3">
        {recipes.map((recipe) => (
          <Card key={recipe.id} className="border-pink-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                {recipe.imageUrl ? (
                  <img
                    src={recipe.imageUrl || "/placeholder.svg"}
                    alt={recipe.name}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                ) : (
                  <div className="text-3xl flex-shrink-0">{recipe.image}</div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-pink-800 mb-1 text-sm">{recipe.name}</h3>
                  {recipe.description && (
                    <p className="text-xs text-pink-600 mb-2 line-clamp-2">{recipe.description}</p>
                  )}
                  <div className="flex flex-wrap gap-1 mb-2">
                    <Badge variant="secondary" className="text-xs bg-pink-100 text-pink-700">
                      {recipe.difficulty}
                    </Badge>
                    <Badge variant="secondary" className="text-xs bg-rose-100 text-rose-700">
                      <Clock className="w-3 h-3 mr-1" />
                      {recipe.time}
                    </Badge>
                    {recipe.servings && (
                      <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700">
                        <Users className="w-3 h-3 mr-1" />
                        {recipe.servings}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <Button
                      size="sm"
                      onClick={() => onRecipeClick(recipe)}
                      className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white text-xs"
                    >
                      Ver Receita
                    </Button>
                    {recipe.suggestedPrice && (
                      <div className="text-xs text-green-600 font-medium flex items-center">
                        <DollarSign className="w-3 h-3 mr-1" />
                        {recipe.suggestedPrice.split("|")[0]}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function RecipeDetailScreen({ recipe }: { recipe: Recipe }) {
  return (
    <div className="p-4 space-y-6">
      {/* Header da Receita */}
      <Card className="bg-gradient-to-r from-pink-100 to-rose-100 border-pink-200">
        <CardContent className="p-6">
          {recipe.imageUrl && (
            <div className="mb-4">
              <img
                src={recipe.imageUrl || "/placeholder.svg"}
                alt={recipe.name}
                className="w-full h-48 rounded-lg object-cover"
              />
            </div>
          )}
          <div className="text-center">
            <h2 className="text-xl font-bold text-pink-800 mb-2">{recipe.name}</h2>
            {recipe.description && <p className="text-sm text-pink-700 mb-3 leading-relaxed">{recipe.description}</p>}
            <div className="flex justify-center flex-wrap gap-2 mb-3">
              <Badge className="bg-pink-200 text-pink-800">{recipe.difficulty}</Badge>
              <Badge className="bg-rose-200 text-rose-800">
                <Clock className="w-3 h-3 mr-1" />
                {recipe.time}
              </Badge>
              {recipe.servings && (
                <Badge className="bg-orange-200 text-orange-800">
                  <Users className="w-3 h-3 mr-1" />
                  {recipe.servings}
                </Badge>
              )}
            </div>
            {recipe.suggestedPrice && (
              <div className="text-sm text-green-700 font-medium flex items-center justify-center">
                <DollarSign className="w-4 h-4 mr-1" />
                {recipe.suggestedPrice}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Ingredientes */}
      <Card className="border-pink-200">
        <CardHeader>
          <CardTitle className="text-lg text-pink-800">🛒 Ingredientes</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm">
                <span className="text-pink-500 mt-1">•</span>
                <span className="text-pink-700">{ingredient}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Modo de Preparo */}
      <Card className="border-pink-200">
        <CardHeader>
          <CardTitle className="text-lg text-pink-800">👩‍🍳 Modo de Preparo</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3">
            {recipe.instructions.map((instruction, index) => (
              <li key={index} className="flex items-start space-x-3 text-sm">
                <span className="bg-pink-200 text-pink-800 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-pink-700">{instruction}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      {/* Dica da Juju */}
      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-orange-200">
        <CardHeader>
          <CardTitle className="text-lg text-pink-800 flex items-center">💡 Dica da Juju</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-pink-700 text-sm italic leading-relaxed">{recipe.tip}</p>
        </CardContent>
      </Card>
    </div>
  )
}

function SupportScreen() {
  return (
    <div className="p-4 space-y-6">
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardContent className="p-6 text-center">
          <div className="text-4xl mb-4">💬</div>
          <h2 className="text-xl font-bold text-pink-800 mb-3">Precisa de Ajuda?</h2>
          <p className="text-pink-700 text-sm mb-6 leading-relaxed">
            Estou aqui para te ajudar com qualquer dúvida sobre as receitas ou sobre como começar seu negócio de doces!
          </p>
          <Button className="bg-green-500 hover:bg-green-600 text-white w-full">
            <MessageCircle className="w-4 h-4 mr-2" />
            Falar com a Juju no WhatsApp
          </Button>
        </CardContent>
      </Card>

      <Card className="border-pink-200">
        <CardHeader>
          <CardTitle className="text-lg text-pink-800">📞 Outras formas de contato</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-pink-700">
            <p className="mb-2">
              <strong>E-mail:</strong> juju@segredinhosdoces.com
            </p>
            <p className="mb-2">
              <strong>Instagram:</strong> @segredinhosdajuju
            </p>
            <p>
              <strong>Horário de atendimento:</strong> Segunda a sexta, 9h às 18h
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200">
        <CardContent className="p-6 text-center">
          <h3 className="font-semibold text-pink-800 mb-3">💕 Dúvidas Frequentes</h3>
          <div className="space-y-3 text-sm text-pink-700 text-left">
            <div>
              <strong>Como precificar meus doces?</strong>
              <p className="text-xs mt-1">Use nossa tabela de precificação no app!</p>
            </div>
            <div>
              <strong>Posso vender essas receitas?</strong>
              <p className="text-xs mt-1">Sim! Todas as receitas são liberadas para venda.</p>
            </div>
            <div>
              <strong>Como conservar os doces?</strong>
              <p className="text-xs mt-1">Cada receita tem dicas específicas de conservação.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function Footer({ currentScreen, onNavigate }: { currentScreen: Screen; onNavigate: (screen: Screen) => void }) {
  return (
    <footer className="bg-white/90 backdrop-blur-sm border-t border-pink-100 fixed bottom-0 left-0 right-0 max-w-md mx-auto">
      <div className="flex justify-around py-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onNavigate("home")}
          className={`flex flex-col items-center space-y-1 ${currentScreen === "home" ? "text-pink-600" : "text-pink-400"}`}
        >
          <Home className="w-5 h-5" />
          <span className="text-xs">Início</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onNavigate("receitas")}
          className={`flex flex-col items-center space-y-1 ${currentScreen === "receitas" ? "text-pink-600" : "text-pink-400"}`}
        >
          <Grid3X3 className="w-5 h-5" />
          <span className="text-xs">Receitas</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onNavigate("support")}
          className={`flex flex-col items-center space-y-1 ${currentScreen === "support" ? "text-pink-600" : "text-pink-400"}`}
        >
          <HeadphonesIcon className="w-5 h-5" />
          <span className="text-xs">Suporte</span>
        </Button>
      </div>
    </footer>
  )
}
