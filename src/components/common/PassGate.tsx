import { useState } from 'react'
import { savePass } from '../../utils/supabaseClient'

// 合言葉の入力（この端末で最初の1回だけ）
export default function PassGate() {
  const [word, setWord] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!word.trim()) return
    setBusy(true)
    setErr('')
    try {
      if (await savePass(word.trim())) { window.location.reload(); return }
      setErr('合言葉が違います')
    } catch {
      setErr('つながりませんでした。もう一度お試しください')
    }
    setBusy(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form onSubmit={submit} className="w-full max-w-sm bg-white rounded-xl shadow p-6 space-y-4">
        <h1 className="text-lg font-bold">Birdmen 財務管理</h1>
        <p className="text-sm text-gray-600">この端末で初めて開くときだけ、合言葉を入れてください。</p>
        <input
          type="password"
          value={word}
          onChange={e => setWord(e.target.value)}
          placeholder="合言葉"
          autoFocus
          className="w-full border rounded-lg px-3 py-2"
        />
        <button type="submit" disabled={busy} className="w-full bg-gray-900 text-white rounded-lg py-2 disabled:opacity-50">
          {busy ? '確認中…' : '開く'}
        </button>
        {err && <p className="text-sm text-red-600">{err}</p>}
      </form>
    </div>
  )
}
