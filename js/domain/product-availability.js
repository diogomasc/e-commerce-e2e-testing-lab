export function isVariantUnavailable(product, size, color) {
    return product.unavailableVariants?.some(variant =>
        variant.size === size && variant.color === color
    ) || false;
}

export function getVariantUnavailableMessage(product, size, color) {
    return isVariantUnavailable(product, size, color)
        ? 'O item, tamanho ou cor desejado encontra-se indisponível.'
        : null;
}
