import { MIN_PREFIX_LENGTH, MIN_TYPO_TOKEN_LENGTH } from "./constants";

export function paddedTrigrams(token: string): string[] {
  if (token.length < 2) return [];
  const padded = `^${token}$`;
  const grams: string[] = [];
  for (let i = 0; i <= padded.length - 3; i++) {
    grams.push(padded.slice(i, i + 3));
  }
  return grams;
}

export function optimalStringAlignment(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const d: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array<number>(b.length + 1).fill(0),
  );
  for (let i = 0; i <= a.length; i++) d[i]![0] = i;
  for (let j = 0; j <= b.length; j++) d[0]![j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i]![j] = Math.min(
        d[i - 1]![j]! + 1,
        d[i]![j - 1]! + 1,
        d[i - 1]![j - 1]! + cost,
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i]![j] = Math.min(d[i]![j]!, d[i - 2]![j - 2]! + 1);
      }
    }
  }
  return d[a.length]![b.length]!;
}

export function maxTypoDistance(tokenLength: number): number {
  if (tokenLength >= 7) return 2;
  if (tokenLength >= MIN_TYPO_TOKEN_LENGTH) return 1;
  return 0;
}

export function isFuzzyMatch(queryToken: string, candidateToken: string): boolean {
  if (!queryToken || !candidateToken) return false;
  if (queryToken === candidateToken) return true;
  if (queryToken.length >= MIN_PREFIX_LENGTH && candidateToken.startsWith(queryToken)) {
    return true;
  }
  const maxDist = maxTypoDistance(queryToken.length);
  if (maxDist === 0) return false;
  return optimalStringAlignment(queryToken, candidateToken) <= maxDist;
}

export function fuzzySimilarity(queryToken: string, candidateToken: string): number {
  if (!queryToken || !candidateToken) return 0;
  if (queryToken === candidateToken) return 1;
  if (queryToken.length >= MIN_PREFIX_LENGTH && candidateToken.startsWith(queryToken)) {
    return 0.8;
  }
  const dist = optimalStringAlignment(queryToken, candidateToken);
  if (dist > maxTypoDistance(queryToken.length)) return 0;
  return Math.max(0, 1 - dist / Math.max(queryToken.length, candidateToken.length));
}
