import { useEffect, useState } from "react";
type UserAvatarProps = {
  name?: string | null;
  image?: string | null;
  className?: string;
};
export default function UserAvatar({
  name,
  image,
  className = "",
}: UserAvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const initial = name?.trim().charAt(0).toLocaleUpperCase() || "?";
  useEffect(() => {
    setImageFailed(false);
    setImageLoaded(false);
  }, [image]);
  return (
    <span
      role="img"
      aria-label={name ? `${name}'s profile` : "Profile"}
      className={`relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full font-semibold ${className}`}
      style={{
        backgroundColor: "var(--color-avatar-background)",
        color: "var(--color-avatar-foreground)",
      }}
    >
      <span aria-hidden="true">{initial}</span>
      {image && !imageFailed && (
        <img
          src={image}
          alt=""
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageFailed(true)}
          className={`absolute inset-0 h-full w-full rounded-full object-cover transition-opacity ${imageLoaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </span>
  );
}
