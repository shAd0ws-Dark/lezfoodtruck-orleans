import { readFileSync } from 'fs'
import { join } from 'path'

export const metadata = {
  title: 'Le Z | Burgers Braisé Orléans',
  description: 'Le vrai burger braisé. Pas un fast-food. Une expérience. 100% Halal, viande du boucher.',
}

export default function Home() {
  const html = readFileSync(join(process.cwd(), 'public', 'lez.html'), 'utf-8')
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
