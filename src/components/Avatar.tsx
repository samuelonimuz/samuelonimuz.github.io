import { images } from '../data/portfolio'
import { PortraitIcon } from './Icons'
import { useTheme } from '../theme/theme'

/**
 * Profile picture. The Mac shell gets the 1-bit dithered portrait; the other
 * themes get the colour original, because dithering only reads as deliberate
 * on a black-and-white desktop. Falls back to the drawn pixel portrait while
 * no image is configured.
 */
export default function Avatar({ size = 80 }: { size?: number }) {
  const { theme } = useTheme()
  const src = theme === 'system7' ? images.pfp : images.pfpColour || images.pfp

  if (!src) return <PortraitIcon size={size} />
  return <img className="avatar-img" src={src} alt={images.pfpAlt} />
}
