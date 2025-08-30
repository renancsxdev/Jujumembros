import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function FruitRecipesSection() {
  const fruitRecipes = [
    { name: "Mousse de Morango", difficulty: "Fácil", time: "30 min", image: "🍓" },
    { name: "Torta de Frutas Vermelhas", difficulty: "Médio", time: "1h 20min", image: "🫐" },
    { name: "Pavê de Maracujá", difficulty: "Fácil", time: "45 min", image: "🥭" },
    { name: "Cheesecake de Frutas", difficulty: "Médio", time: "2h", image: "🍒" },
    { name: "Salada de Frutas Especial", difficulty: "Fácil", time: "15 min", image: "🍇" },
    { name: "Sorvete de Açaí", difficulty: "Médio", time: "3h", image: "🍇" },
  ]

  return (
    <section id="frutas" className="scroll-mt-20">
      <Card className="border-pink-200">
        <CardHeader>
          <CardTitle className="text-2xl text-pink-800 flex items-center">🍓 Receitas com Frutas</CardTitle>
          <CardDescription className="text-pink-600">
            Doces refrescantes e saudáveis com o sabor natural das frutas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {fruitRecipes.map((recipe, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer border-pink-100">
                <CardContent className="p-4">
                  <div className="text-center mb-3">
                    <div className="text-4xl mb-2">{recipe.image}</div>
                    <h3 className="font-semibold text-pink-800 mb-1">{recipe.name}</h3>
                  </div>
                  <div className="flex justify-between text-xs text-pink-600 mb-3">
                    <span className="bg-pink-100 px-2 py-1 rounded">{recipe.difficulty}</span>
                    <span className="bg-rose-100 px-2 py-1 rounded">{recipe.time}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full border-pink-200 text-pink-700 hover:bg-pink-50 bg-transparent"
                  >
                    Ver Receita
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

export function CakesSection() {
  const cakeRecipes = [
    { name: "Bolo de Chocolate", difficulty: "Médio", time: "1h 30min", image: "🍫" },
    { name: "Bolo Red Velvet", difficulty: "Difícil", time: "2h", image: "❤️" },
    { name: "Bolo de Cenoura", difficulty: "Fácil", time: "1h", image: "🥕" },
    { name: "Bolo de Limão", difficulty: "Fácil", time: "50 min", image: "🍋" },
    { name: "Bolo Prestígio", difficulty: "Médio", time: "1h 45min", image: "🥥" },
    { name: "Bolo de Aniversário", difficulty: "Difícil", time: "3h", image: "🎂" },
  ]

  return (
    <section id="bolos" className="scroll-mt-20">
      <Card className="border-pink-200">
        <CardHeader>
          <CardTitle className="text-2xl text-pink-800 flex items-center">🎂 Bolos Especiais</CardTitle>
          <CardDescription className="text-pink-600">
            Bolos irresistíveis para todas as ocasiões especiais
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cakeRecipes.map((recipe, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer border-pink-100">
                <CardContent className="p-4">
                  <div className="text-center mb-3">
                    <div className="text-4xl mb-2">{recipe.image}</div>
                    <h3 className="font-semibold text-pink-800 mb-1">{recipe.name}</h3>
                  </div>
                  <div className="flex justify-between text-xs text-pink-600 mb-3">
                    <span className="bg-pink-100 px-2 py-1 rounded">{recipe.difficulty}</span>
                    <span className="bg-rose-100 px-2 py-1 rounded">{recipe.time}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full border-pink-200 text-pink-700 hover:bg-pink-50 bg-transparent"
                  >
                    Ver Receita
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

export function BreadSection() {
  const breadRecipes = [
    { name: "Pão de Açúcar", difficulty: "Médio", time: "2h 30min", image: "🍞" },
    { name: "Pão Doce Recheado", difficulty: "Difícil", time: "3h", image: "🥖" },
    { name: "Brioche Francês", difficulty: "Difícil", time: "4h", image: "🥐" },
    { name: "Pão de Mel", difficulty: "Médio", time: "1h 45min", image: "🍯" },
    { name: "Rosca Doce", difficulty: "Médio", time: "2h 15min", image: "🍩" },
    { name: "Pão de Canela", difficulty: "Fácil", time: "1h 30min", image: "🌀" },
  ]

  return (
    <section id="paes" className="scroll-mt-20">
      <Card className="border-pink-200">
        <CardHeader>
          <CardTitle className="text-2xl text-pink-800 flex items-center">🍞 Pães Doces</CardTitle>
          <CardDescription className="text-pink-600">
            Pães artesanais doces para acompanhar seu café da manhã
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {breadRecipes.map((recipe, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer border-pink-100">
                <CardContent className="p-4">
                  <div className="text-center mb-3">
                    <div className="text-4xl mb-2">{recipe.image}</div>
                    <h3 className="font-semibold text-pink-800 mb-1">{recipe.name}</h3>
                  </div>
                  <div className="flex justify-between text-xs text-pink-600 mb-3">
                    <span className="bg-pink-100 px-2 py-1 rounded">{recipe.difficulty}</span>
                    <span className="bg-rose-100 px-2 py-1 rounded">{recipe.time}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full border-pink-200 text-pink-700 hover:bg-pink-50 bg-transparent"
                  >
                    Ver Receita
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
