import { useState, useEffect, useMemo } from "react";
import type { User } from "../types/types";
import { generateUsersAsync } from "./useGenerate";
import { buildIndex } from "./useBuild";

export const useUsers = (interestFilter: string) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [indexState, setIndexState] = useState<{ index: Map<string, number[]>; idMap: Map<number, User> } | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchOrGenerate = async () => {
      try {
        const res = await fetch("/users.json");
        if (!res.ok) throw new Error("users.json not found");
        const data: User[] = await res.json();
        if (cancelled) return;
        setUsers(data);
        setIndexState(buildIndex(data));
      } catch {
        const gen = await generateUsersAsync(10000, 1000);
        if (cancelled) return;
        setUsers(gen);
        setIndexState(buildIndex(gen));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchOrGenerate();
    return () => { cancelled = true; };
  }, []);

  const filteredUsers = useMemo(() => {
    const q = interestFilter.trim().toLowerCase();
    if (!q || !indexState) return users;
    const matched = new Set<number>();
    for (const [key, arr] of indexState.index) {
      if (key.includes(q)) {
        for (const id of arr) matched.add(id);
      }
    }
    const out: User[] = [];
    for (const id of matched) {
      const u = indexState.idMap.get(id);
      if (u) out.push(u);
    }
    return out;
  }, [interestFilter, users, indexState]);

  return { users: filteredUsers, loading };
};