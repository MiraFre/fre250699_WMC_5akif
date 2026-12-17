type Props = {
  value: string
  onChange: (value: string) => void
}

function Suchzeile({ value, onChange }: Props) {
  return (
    <input
      className="suchzeile"
      type="search"
      placeholder="Nach Titel suchen…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

export default Suchzeile
