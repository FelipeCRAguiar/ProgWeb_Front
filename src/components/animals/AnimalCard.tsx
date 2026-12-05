interface AnimalCardProps {
  name: string
  imageUrl?: string
}

export default function AnimalCard({ name, imageUrl }: AnimalCardProps) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-border bg-paper p-4">
      <img src={imageUrl} alt={name} className="h-32 w-32 object-contain" />
      <p className="mt-2 font-semibold">{name}</p>
    </div>
  )
}