import { useState, useCallback } from 'react'
import { Camera, Sparkles, Upload } from 'lucide-react'
import { geminiAnalyzeRoom } from '../../lib/gemini'
import { fileToBase64 } from '../../lib/utils'
import { Button } from '../ui/Button'

interface ColorSuggestion {
  name: string
  hex: string
  reason: string
}

interface AnalysisResult {
  style: string
  primaryColors: string[]
  tags: string[]
  suggestions: ColorSuggestion[]
}

export function DecorAdvisor() {
  const [preview, setPreview]     = useState<string | null>(null)
  const [loading, setLoading]     = useState(false)
  const [result, setResult]       = useState<AnalysisResult | null>(null)
  const [error, setError]         = useState<string | null>(null)

  const handleFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Vui lòng chọn file ảnh (JPG, PNG...)')
      return
    }
    if (file.size > 4 * 1024 * 1024) {
      setError('Ảnh tối đa 4MB')
      return
    }

    setError(null)
    setResult(null)
    const url = URL.createObjectURL(file)
    setPreview(url)
    setLoading(true)

    try {
      const base64 = await fileToBase64(file)
      const raw    = await geminiAnalyzeRoom(base64)
      // Strip markdown code fences nếu có
      const json   = raw.replace(/```json|```/g, '').trim()
      setResult(JSON.parse(json))
    } catch {
      setError('Không thể phân tích ảnh. Vui lòng thử ảnh khác hoặc kiểm tra API key.')
    } finally {
      setLoading(false)
    }
  }, [])

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 bg-brand-100 rounded-xl flex items-center justify-center">
          <Camera className="w-5 h-5 text-brand-600" />
        </div>
        <div>
          <h3 className="text-base font-medium text-brand-900">AI Phối màu phòng ngủ</h3>
          <p className="text-xs text-brand-400">Upload ảnh → AI gợi ý màu chăn ga phù hợp</p>
        </div>
      </div>

      {/* Upload zone */}
      <label
        htmlFor="room-upload"
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        className={`block border-2 border-dashed rounded-xl cursor-pointer transition-colors
                    mb-4 ${preview
                      ? 'border-brand-300 bg-brand-50'
                      : 'border-brand-200 hover:border-brand-400 bg-white'}`}
      >
        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt="Ảnh phòng ngủ"
              className="w-full h-48 object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex items-center justify-center
                            bg-black/20 rounded-xl opacity-0 hover:opacity-100 transition-opacity">
              <span className="text-white text-xs font-medium bg-black/50 px-3 py-1.5 rounded-full">
                Đổi ảnh khác
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 gap-3">
            <Upload className="w-8 h-8 text-brand-300" />
            <div className="text-center">
              <p className="text-sm font-medium text-brand-700">
                Kéo thả hoặc click để chọn ảnh
              </p>
              <p className="text-xs text-brand-400 mt-1">JPG, PNG — tối đa 4MB</p>
            </div>
          </div>
        )}
      </label>
      <input
        id="room-upload"
        type="file"
        accept="image/*"
        onChange={onInputChange}
        className="hidden"
      />

      {/* Error */}
      {error && (
        <p className="text-xs text-red-500 mb-4 px-1">{error}</p>
      )}

      {/* Loading */}
      {loading && (
        <div className="card p-4 flex items-center gap-3 mb-4">
          <Sparkles className="w-4 h-4 text-brand-400 animate-pulse" />
          <div>
            <p className="text-sm font-medium text-brand-800">Đang phân tích phòng ngủ...</p>
            <p className="text-xs text-brand-400">Gemini Vision đang nhận diện phong cách và màu sắc</p>
          </div>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="space-y-4">
          {/* Style analysis */}
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span className="text-sm font-medium text-brand-900">Kết quả phân tích</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              <span className="text-xs px-2.5 py-1 bg-brand-100 text-brand-700 rounded-full font-medium">
                {result.style}
              </span>
              {result.tags.map((tag) => (
                <span key={tag} className="text-xs px-2.5 py-1 bg-brand-50 text-brand-500 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-xs text-brand-500">
              Màu chủ đạo: {result.primaryColors.join(', ')}
            </p>
          </div>

          {/* Color suggestions */}
          <div>
            <p className="text-sm font-medium text-brand-900 mb-3">
              Màu chăn ga được gợi ý
            </p>
            <div className="space-y-2.5">
              {result.suggestions.map((s) => (
                <div key={s.name} className="card p-3 flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex-shrink-0 border border-brand-100"
                    style={{ background: s.hex }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-brand-800">{s.name}</p>
                    <p className="text-xs text-brand-400 mt-0.5 line-clamp-2">{s.reason}</p>
                  </div>
                  <Button variant="ghost" size="sm">Xem</Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
