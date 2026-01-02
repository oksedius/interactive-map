import type { User } from "../types/types";

export function buildIndex(users: User[]) {
  const index = new Map<string, number[]>();
  const idMap = new Map<number, User>();
  for (const u of users) {
    idMap.set(u.id, u);
    for (const it of u.interests) {
      const key = it.toLowerCase();
      const arr = index.get(key);
      if (arr) arr.push(u.id);
      else index.set(key, [u.id]);
    }
  }
  return { index, idMap };
}