type IllustrationImageProps = {
  src: string
  alt: string
  lazy?: boolean
}

export function IllustrationImage({ src, alt, lazy = true }: IllustrationImageProps) {
  return (
    <div className="illustration-frame">
      <img
        src={src}
        alt={alt}
        width={1152}
        height={864}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
      />
    </div>
  )
}
