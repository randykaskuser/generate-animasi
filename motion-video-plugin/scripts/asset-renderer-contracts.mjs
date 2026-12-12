export function validateAssetRendererContracts({ assets, renderers, knownTokens }) {
  const errors = [];
  const rendererById = new Map(renderers.map(renderer => [renderer.id, renderer]));
  const assetIds = new Set();

  for (const asset of assets) {
    if (assetIds.has(asset.id)) errors.push(`duplicate asset id: ${asset.id}`);
    assetIds.add(asset.id);
    for (const renderer of asset.supportedRenderers ?? []) {
      const rendererDefinition = rendererById.get(renderer);
      if (!rendererDefinition) errors.push(`asset ${asset.id}: unknown renderer ${renderer}`);
      else if (!rendererDefinition.sourceFormats?.includes(asset.sourceFormat)) {
        errors.push(`asset ${asset.id}: source format ${asset.sourceFormat} is not supported by renderer ${renderer}`);
      }
    }
    for (const token of asset.tokenDependencies ?? []) {
      if (!knownTokens.has(token)) errors.push(`asset ${asset.id}: unknown token dependency ${token}`);
    }
  }
  return errors;
}

export function isRendererCompatible(asset, rendererId) {
  return Array.isArray(asset?.supportedRenderers) && asset.supportedRenderers.includes(rendererId);
}
