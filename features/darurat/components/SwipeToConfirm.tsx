"use client"

import { useRef, useState, useCallback } from "react"
import { AlertTriangle, ChevronRight, CheckCircle2, Loader2, Send } from "lucide-react"

interface SwipeToConfirmProps {
  onConfirm: () => void
  disabled?: boolean
  loading?: boolean
  variant?: "red" | "green"
  label?: string
  loadingLabel?: string
  confirmedLabel?: string
}

const TRACK_WIDTH = 320   // px — logical max width of track
const THUMB_SIZE = 52     // px — size of draggable thumb
const THRESHOLD = 0.82    // fraction of travel required to confirm

export default function SwipeToConfirm({ onConfirm, disabled, loading, variant = "red", label, loadingLabel, confirmedLabel }: SwipeToConfirmProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [dragX, setDragX] = useState(0)
  const [confirmed, setConfirmed] = useState(false)
  const isDragging = useRef(false)
  const startX = useRef(0)

  const isGreen = variant === "green"

  // Colors based on variant
  const colors = {
    trackBg: isGreen ? "bg-green-100" : "bg-red-100",
    trackBgDisabled: "bg-gray-100",
    fill: isGreen ? "bg-green-500/20" : "bg-red-500/20",
    labelText: isGreen ? "text-green-700" : "text-red-600",
    thumb: isGreen ? "bg-green-600 hover:bg-green-700 active:bg-green-800" : "bg-red-600 hover:bg-red-700 active:bg-red-800",
    loadingBg: isGreen ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600",
    confirmedBg: "bg-green-100 text-green-700",
  }

  const getTrackWidth = () => trackRef.current?.clientWidth ?? TRACK_WIDTH
  const maxTravel = () => getTrackWidth() - THUMB_SIZE - 8 // 8px padding

  // ── pointer events (works for both mouse & touch) ──
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (disabled || loading || confirmed) return
    isDragging.current = true
    startX.current = e.clientX - dragX
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }, [disabled, loading, confirmed, dragX])

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return
    const raw = e.clientX - startX.current
    const clamped = Math.max(0, Math.min(raw, maxTravel()))
    setDragX(clamped)
  }, [])

  const onPointerUp = useCallback(() => {
    if (!isDragging.current) return
    isDragging.current = false

    const travel = dragX / maxTravel()
    if (travel >= THRESHOLD) {
      setDragX(maxTravel())
      setConfirmed(true)
      onConfirm()
    } else {
      // Snap back with spring animation
      setDragX(0)
    }
  }, [dragX, onConfirm])

  // progress 0→1
  const progress = Math.min(dragX / maxTravel(), 1)
  const labelOpacity = 1 - progress * 2   // fade out label as user drags

  if (loading) {
    return (
      <div className={`w-full h-14 rounded-2xl flex items-center justify-center gap-2 ${colors.loadingBg}`}>
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="font-semibold text-sm">{loadingLabel ?? "Mengirim..."}</span>
      </div>
    )
  }

  if (confirmed) {
    return (
      <div className={`w-full h-14 rounded-2xl flex items-center justify-center gap-2 ${colors.confirmedBg}`}>
        <CheckCircle2 className="w-5 h-5" />
        <span className="font-semibold text-sm">{confirmedLabel ?? "Terkirim!"}</span>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {/* Track */}
      <div
        ref={trackRef}
        className={`relative w-full h-14 rounded-2xl overflow-hidden select-none touch-none ${
          disabled ? colors.trackBgDisabled : colors.trackBg
        } ${disabled ? "cursor-not-allowed" : "cursor-grab active:cursor-grabbing"}`}
      >
        {/* Fill bar */}
        <div
          className={`absolute left-0 top-0 h-full ${colors.fill} transition-none rounded-2xl`}
          style={{ width: `${dragX + THUMB_SIZE + 4}px` }}
        />

        {/* Background label */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: Math.max(0, labelOpacity) }}
        >
          <span className={`text-sm font-bold tracking-wide flex items-center gap-1.5 ${disabled ? "text-gray-400" : colors.labelText}`}>
            <ChevronRight className="w-4 h-4 opacity-60" />
            <ChevronRight className="w-4 h-4 opacity-40 -ml-3" />
            {label ?? "Geser untuk kirim"}
            <ChevronRight className="w-4 h-4 opacity-40" />
            <ChevronRight className="w-4 h-4 opacity-60 -ml-3" />
          </span>
        </div>

        {/* Thumb */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{
            transform: `translateX(${dragX}px)`,
            transition: isDragging.current ? "none" : "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
            left: 4,
            top: 4,
            width: THUMB_SIZE,
            height: THUMB_SIZE,
          }}
          className={`absolute flex items-center justify-center rounded-xl shadow-lg z-10 ${
            disabled
              ? "bg-gray-300 cursor-not-allowed"
              : `${colors.thumb} cursor-grab active:cursor-grabbing`
          }`}
        >
          {isGreen
            ? <Send className="w-5 h-5 text-white drop-shadow" />
            : <AlertTriangle className="w-6 h-6 text-white drop-shadow" />
          }
        </div>
      </div>

      <p className="text-xs text-center text-gray-400">
        Tahan dan geser ke kanan untuk mengirim
      </p>
    </div>
  )
}
