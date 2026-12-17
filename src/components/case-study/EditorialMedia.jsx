import { useState } from 'react'
import EditorialMotion from './EditorialMotion'
import './EditorialCaseStudy.css'

export default function EditorialMedia({ asset, wide = false, active = true }) {
  const [failed, setFailed] = useState(false)
  const ratio = asset?.aspectRatio ?? (wide ? '16 / 9' : '1 / 1')
  const CustomMedia = asset?.component

  if (!asset) {
    return <div className="editorial-placeholder" style={{ aspectRatio: ratio }} aria-hidden="true" />
  }

  return (
    <figure data-media-id={asset.id}>
      {asset.type === 'lottie' || asset.type === 'video' ? (
        <EditorialMotion key={active ? 'active' : 'inactive'} asset={asset} active={active} priority={wide} />
      ) : CustomMedia ? (
        <div style={{ aspectRatio: ratio }}><CustomMedia asset={asset} /></div>
      ) : asset.placeholder ? (
        <div className="editorial-placeholder editorial-placeholder--labeled" style={{ '--editorial-placeholder-ratio': ratio }}>
          <div className="editorial-placeholder-copy">
            <p className="editorial-placeholder-kicker">Image to add</p>
            <p className="font-medium">{asset.placeholder.title}</p>
            <p>{asset.placeholder.purpose}</p>
            <p className="editorial-placeholder-framing">{asset.placeholder.framing}</p>
          </div>
        </div>
      ) : asset.src && !failed ? (
        <img
          className="block w-full bg-container object-contain"
          style={{ aspectRatio: ratio }}
          src={asset.src}
          alt={asset.alt}
          loading={wide ? 'eager' : 'lazy'}
          fetchPriority={wide ? 'high' : undefined}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="editorial-placeholder" style={{ aspectRatio: ratio }} role="img" aria-label={asset.alt} />
      )}
      {asset.caption && <figcaption className="mt-2 type-caption text-primary">{asset.caption}</figcaption>}
    </figure>
  )
}
