import type { BBox } from "geojson";

export function getBoundsFromCoordinates(coordinates: BBox) {
  const [minLng, minLat, maxLng, maxLat] = coordinates;
  return [
    [minLng, minLat],
    [maxLng, maxLat]
  ] as [[number, number], [number, number]];
}