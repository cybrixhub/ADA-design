import Image, { type ImageProps } from "next/image";

/** next/image for dashboard content: shows nothing while no image is chosen */
export default function CmsImage({ src, alt, ...rest }: Omit<ImageProps, "src" | "alt"> & { src?: string; alt?: string }) {
  if (!src) return null;
  return <Image src={src} alt={alt ?? ""} {...rest} />;
}
