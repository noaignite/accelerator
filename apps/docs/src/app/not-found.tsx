import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="mb-5 text-3xl font-semibold">Page not found</h1>
      <p className="mb-6 text-fd-muted-foreground">This documentation page does not exist.</p>
      <Link className="text-fd-primary" href="/">
        Back to documentation →
      </Link>
    </main>
  )
}
