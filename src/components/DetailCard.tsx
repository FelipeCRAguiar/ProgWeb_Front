
interface DetailCardProps {
  label: string;
  value: string | number;
}

export default function DetailCard({ label, value }: DetailCardProps) {
  return (
    <p>
      <strong className="text-text">{label}:</strong>{" "}
      {value || "Não informado"}
    </p>
  );
}
