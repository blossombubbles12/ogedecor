export function toSeoSlug(value: string) {
    return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
        .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function projectSlug(title: string, id: string | number) {
    return `${toSeoSlug(title) || "project"}-${id}`;
}

export function productUrlIndex(products: { id: number; name: string; slug?: string | null }[]) {
    const canonical = new Map<number, string>();
    const routes = new Map<string, number>();

    // Keep existing clean public URLs, assigning a duplicate to its first listed product.
    for (const { id, slug } of products) {
        if (slug && slug === toSeoSlug(slug) && !/^\d+$/.test(slug) && !routes.has(slug)) {
            routes.set(slug, id);
            canonical.set(id, slug);
        }
    }
    for (const { id, name, slug } of products) {
        if (canonical.has(id)) continue;
        const base = toSeoSlug(slug || name) || "product";
        let candidate = `${base}-${id}`;
        while (routes.has(candidate)) candidate += "-item";
        routes.set(candidate, id);
        canonical.set(id, candidate);
    }
    for (const { id, name, slug } of products) {
        for (const alias of [String(id), slug, toSeoSlug(name)]) {
            if (alias && !routes.has(alias)) routes.set(alias, id);
        }
    }
    return { canonical, routes };
}
