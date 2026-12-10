type CoverMedia = string | { url?: string; type?: string };

export default function ProjectCover({ media, className = "" }: {
    media?: CoverMedia | null;
    className?: string;
}) {
    const url = typeof media === "string" ? media : media?.url;
    if (!url) return null;

    const classes = `absolute inset-0 size-full object-cover ${className}`;
    if (typeof media === "object" && media?.type === "video") {
        return <video src={url} preload="metadata" muted playsInline aria-hidden="true" className={classes} />;
    }

    // Projects also accept direct image URLs from hosts outside Next's image allowlist.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" className={classes} />;
}
