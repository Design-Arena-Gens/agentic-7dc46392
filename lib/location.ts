const R_EARTH_KM = 6371;

export type Coordinates = {
  lat: number;
  lng: number;
};

export function toRadians(value: number): number {
  return (value * Math.PI) / 180;
}

export function calculateDistanceKm(
  pointA: Coordinates,
  pointB: Coordinates
): number {
  const dLat = toRadians(pointB.lat - pointA.lat);
  const dLon = toRadians(pointB.lng - pointA.lng);

  const lat1 = toRadians(pointA.lat);
  const lat2 = toRadians(pointB.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) *
      Math.sin(dLon / 2) *
      Math.cos(lat1) *
      Math.cos(lat2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R_EARTH_KM * c;
}

export function formatDistance(kilometers: number): string {
  if (Number.isNaN(kilometers)) {
    return "N/A";
  }

  if (kilometers < 1) {
    return `${Math.round(kilometers * 1000)} m`;
  }

  if (kilometers < 10) {
    return `${kilometers.toFixed(1)} km`;
  }

  return `${Math.round(kilometers)} km`;
}
