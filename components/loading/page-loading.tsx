import { CompassLoading } from "@/components/ui/compass-loading"

interface PageLoadingProps {
  message?: string
}

export function PageLoading({ message = "Charting the course..." }: PageLoadingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-ocean-light to-ocean-dark flex items-center justify-center">
      <div className="text-center">
        <CompassLoading size="lg" />
        <p className="text-parchment font-pirata text-xl mt-4">{message}</p>
      </div>
    </div>
  )
}
