import Image from 'next/image'
import Link from 'next/link'

export function Brand({ href = '/' }: { href?: string }) {
  return (
    <Link href={href} className="brand">
      <BrandContent />
    </Link>
  )
}

export function BrandContent() {
  return (
    <span className="brand">
      <Image src="/accelerator-logo.png" alt="" width={32} height={32} />
      <span>
        Accelerator<span className="brand-by">by NoA Ignite</span>
      </span>
    </span>
  )
}
