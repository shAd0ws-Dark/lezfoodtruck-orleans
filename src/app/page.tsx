import { readFileSync } from 'fs'
import { join } from 'path'

export const metadata = {
  title: 'Le Z | Burgers Braisé Orléans',
  description: 'Le vrai burger braisé. Pas un fast-food. Une expérience. 100% Halal, viande du boucher.',
}

export default function Home() {
  const html = readFileSync(join(process.cwd(), 'public', 'lez.html'), 'utf-8')

  // Extract CSS from <style> tags
  const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/i)
  const css = styleMatch ? styleMatch[1] : ''

  // Extract body content (everything between <body> and </body>)
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)
  const body = bodyMatch ? bodyMatch[1] : html

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div dangerouslySetInnerHTML={{ __html: body }} />
    </>
  )
}
