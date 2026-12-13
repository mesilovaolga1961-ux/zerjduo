import { useRouter } from 'next/router'
import { SpeechExercisePage } from '@/components/speech-pages'

export default function SpeakingExercisePage() {
  const router = useRouter()
  const { id } = router.query

  if (!id) return null

  return <SpeechExercisePage exerciseId={id} />
}
