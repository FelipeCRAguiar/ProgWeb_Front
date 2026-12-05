import { animaisMock } from '@/data/animals/animals.mock'

export default function AnimaisPage() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-3xl font-bold text-primary">Animais</h1>
      <p className="text-text-muted">Encontre seu novo amigo</p>

      <ul className="mt-6 flex flex-wrap gap-4">
        {animaisMock.map((animal) => (
          <li key={animal.id}>
            <img
              src={animal.animalImage[0]?.imageUrl}
              alt={animal.name}
              className="h-32 w-32 object-contain"
            />
            <p>{animal.name}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}