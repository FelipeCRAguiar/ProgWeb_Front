export interface Animal {
  id: number
  name: string
  race: {
    size: 'PEQUENO' | 'MEDIO' | 'GRANDE'
    species: { name: string }
  }
  animalImage: { imageUrl: string }[]
}

export const animaisMock: Animal[] = [
  {
    id: 1,
    name: 'Rex',
    race: { size: 'MEDIO', species: { name: 'Cão' } },
    animalImage: [{ imageUrl: '/img/PetHero/SFCao.png' }],
  },
  {
    id: 2,
    name: 'Mia',
    race: { size: 'MEDIO', species: { name: 'Gato' } },
    animalImage: [{ imageUrl: '/img/PetHero/SFGato.png' }],
  },
  {
    id: 3,
    name: 'Thor',
    race: { size: 'GRANDE', species: { name: 'Cão' } },
    animalImage: [{ imageUrl: '/img/PetHero/SFCao.png' }],
  },
    {
    id: 4,
    name: 'Bob',
    race: { size: 'PEQUENO', species: { name: 'Cão' } },
    animalImage: [{ imageUrl: '/img/PetHero/SFCao.png' }],
  },
  {
    id: 5,
    name: 'Bolinha',
    race: { size: 'MEDIO', species: { name: 'Cão' } },
    animalImage: [],
  },
  {
    id: 6,
    name: 'Luna',
    race: { size: 'MEDIO', species: { name: 'Gato' } },
    animalImage: [{ imageUrl: '/img/PetHero/SFGato.png' }],
  },
]