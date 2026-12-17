'use client';
import { useEffect, useState } from 'react';
import { getLatestTrends, isLive, type Trend } from '../lib/trends';

/** 처음엔 빌드 시점 데이터를 보여주고, Supabase가 연결돼 있으면 열자마자 + 5분마다 새로 받는다. */
export function useLiveTrends(initial: Trend[]) {
  const [trends, setTrends] = useState(initial);
  useEffect(() => {
    if (!isLive) return;
    let alive = true;
    const load = () => getLatestTrends().then((t) => alive && setTrends(t));
    load();
    const id = setInterval(load, 5 * 60 * 1000);
    return () => { alive = false; clearInterval(id); };
  }, []);
  return trends;
}
