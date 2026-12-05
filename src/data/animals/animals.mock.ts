export interface Animal {
  id: number
  name: string
  race: {
    size: 'PEQUENO' | 'MEDIO' | 'GRANDE'
    species: { name: string }
  }
  animalImage: { imageUrl: string }[]
}