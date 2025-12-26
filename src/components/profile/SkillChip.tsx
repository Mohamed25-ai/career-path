type SkillChipProps = {
  label: string
}

export default function SkillChip({ label }: SkillChipProps) {
  return (
    <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white">
      {label}
    </span>
  )
}
