import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  throw new Error('VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY が設定されていません（.env.localを確認してください）')
}

// データ倉庫の合言葉。公開されている anon キーだけでは読み書きできないので、
// 端末ごとに1回入れてもらい、この端末に覚えておく。リンクの末尾 #k=合言葉 で開いた時も覚える。
const PASS_KEY = 'birdmen-db-key'

const readPass = (): string => {
  try { return localStorage.getItem(PASS_KEY) || '' } catch { return '' }
}
const keepPass = (word: string) => {
  try { localStorage.setItem(PASS_KEY, word) } catch { /* 覚えられなくても、開いている間は使える */ }
}

let pass = readPass()
const fromLink = window.location.hash.match(/[#&]k=([^&]+)/)
if (fromLink) {
  pass = decodeURIComponent(fromLink[1])
  keepPass(pass)
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
}

export const hasPass = () => Boolean(pass)

// 合言葉が正しいか確かめて、正しければこの端末に覚える
export const savePass = async (word: string): Promise<boolean> => {
  const res = await fetch(`${url}/rest/v1/rpc/birdmen_key_check`, {
    method: 'POST',
    headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}`, 'Content-Type': 'application/json', 'x-birdmen-key': word },
    body: '{}',
  })
  if (!res.ok || (await res.json()) !== true) return false
  keepPass(word)
  return true
}

export const supabase = createClient(url, anonKey, {
  global: { headers: pass ? { 'x-birdmen-key': pass } : {} },
})
