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
    name: 'Lagertha',
    race: { size: 'MEDIO', species: { name: 'Cachorro' } },
    animalImage: [{ imageUrl: '/img/PetHero/SFCao.png' }],
  },
  {
    id: 2,
    name: 'Chanel',
    race: { size: 'PEQUENO', species: { name: 'Hamster' } },
    animalImage: [{ imageUrl: '/img/PetHero/SFHamster.png' }],
  },
  {
    id: 3,
    name: 'Stuart',
    race: { size: 'PEQUENO', species: { name: 'Porquinho-da-índia' } },
    animalImage: [{ imageUrl: '/img/PetHero/SFPorquinho.png' }],
  },
  {
    id: 4,
    name: 'Pernalonga',
    race: { size: 'PEQUENO', species: { name: 'Coelho' } },
    animalImage: [{ imageUrl: '/img/PetHero/SFCoelho.png' }],
  },
  {
    id: 5,
    name: 'Francisco',
    race: { size: 'PEQUENO', species: { name: 'Gato' } },
    animalImage: [{ imageUrl: '/img/PetHero/SFGato.png' }],
  },
  {
    id: 6,
    name: 'Bolinha',
    race: { size: 'MEDIO', species: { name: 'Cachorro' } },
    animalImage: [],
  },
]
