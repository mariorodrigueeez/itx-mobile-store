import { type ComponentProps, useState } from 'react'

interface ProductImageProps extends Pick<ComponentProps<'img'>, 'loading' | 'fetchPriority'> {
  src: string
  alt: string
  className: string
}

export function ProductImage({ src, alt, className, ...props }: ProductImageProps) {
  const [hasFailed, setHasFailed] = useState(false)

  if (hasFailed) {
    return (
      <span
        className={`flex aspect-[160/212] items-center justify-center rounded-lg border-2 border-dashed border-control p-2 text-center text-sm text-muted ${className}`}
      >
        Imagen no disponible
      </span>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      width={160}
      height={212}
      onError={() => setHasFailed(true)}
      className={`object-contain ${className}`}
      {...props}
    />
  )
}
