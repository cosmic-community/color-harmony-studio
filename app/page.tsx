import ColorGenerator from '@/components/ColorGenerator'
import Header from '@/components/Header'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <ColorGenerator />
    </main>
  )
}