"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { MapPin, X, CheckCircle2, Loader2 } from "lucide-react"

interface MapPickerProps {
  initialLat: number
  initialLng: number
  onLocationSelect: (lat: number, lng: number) => void
  onClose: () => void
}

export default function MapPicker({ initialLat, initialLng, onLocationSelect, onClose }: MapPickerProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<google.maps.Map | null>(null)
  const [currentLat, setCurrentLat] = useState(initialLat)
  const [currentLng, setCurrentLng] = useState(initialLng)
  const [isMoving, setIsMoving] = useState(false)
  const [address, setAddress] = useState("Mengambil lokasi...")

  useEffect(() => {
    // Load Google Maps Script
    const loadGoogleMaps = () => {
      if (typeof google !== 'undefined') {
        initMap()
        return
      }

      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`
      script.async = true
      script.defer = true
      script.onload = initMap
      document.head.appendChild(script)
    }

    const initMap = () => {
      if (!mapRef.current) return

      const map = new google.maps.Map(mapRef.current, {
        center: { lat: initialLat, lng: initialLng },
        zoom: 17,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        zoomControl: true,
        gestureHandling: 'greedy',
      })

      mapInstanceRef.current = map

      // Update coordinates when map center changes
      map.addListener('center_changed', () => {
        const center = map.getCenter()
        if (center) {
          setCurrentLat(center.lat())
          setCurrentLng(center.lng())
        }
      })

      // Detect when map starts moving
      map.addListener('dragstart', () => {
        setIsMoving(true)
      })

      // Detect when map stops moving
      map.addListener('idle', () => {
        setIsMoving(false)
        const center = map.getCenter()
        if (center) {
          setCurrentLat(center.lat())
          setCurrentLng(center.lng())
          // Optionally fetch address using Geocoding API
          fetchAddress(center.lat(), center.lng())
        }
      })

      // Initial address fetch
      fetchAddress(initialLat, initialLng)
    }

    const fetchAddress = async (lat: number, lng: number) => {
      try {
        const response = await fetch(
          `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`
        )
        const data = await response.json()
        if (data.results && data.results[0]) {
          setAddress(data.results[0].formatted_address)
        } else {
          setAddress(`${lat.toFixed(6)}, ${lng.toFixed(6)}`)
        }
      } catch {
        setAddress(`${lat.toFixed(6)}, ${lng.toFixed(6)}`)
      }
    }

    loadGoogleMaps()
  }, [initialLat, initialLng])

  const handleConfirm = () => {
    onLocationSelect(currentLat, currentLng)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
      {/* Mobile-first design - Full screen on mobile */}
      <div className="bg-white w-full h-full md:rounded-2xl md:shadow-2xl md:w-full md:max-w-4xl md:h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between shadow-lg relative z-10">
          <div className="flex items-center gap-3 text-white">
            <MapPin className="w-5 h-5 md:w-6 md:h-6" />
            <div>
              <h2 className="text-base md:text-lg font-bold">Pilih Lokasi Darurat</h2>
              <p className="text-xs md:text-sm text-green-100">Geser peta untuk memilih titik</p>
            </div>
          </div>
          <Button
            onClick={onClose}
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/20 h-8 w-8 p-0"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Map Container with Fixed Center Pin */}
        <div className="flex-1 relative">
          {/* Google Maps */}
          <div ref={mapRef} className="w-full h-full" />
          
          {/* Fixed Center Pin (Shopee Food Style) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative">
              {/* Pin Icon */}
              <div
                className={`transition-all duration-200 ${
                  isMoving ? 'translate-y-[-20px] scale-110' : 'translate-y-0 scale-100'
                }`}
              >
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="drop-shadow-2xl"
                >
                  {/* Shadow */}
                  <ellipse
                    cx="24"
                    cy="44"
                    rx="8"
                    ry="3"
                    fill="black"
                    opacity="0.3"
                    className={isMoving ? 'opacity-10' : 'opacity-30'}
                  />
                  {/* Pin body */}
                  <path
                    d="M24 4C16.268 4 10 10.268 10 18C10 28.5 24 44 24 44C24 44 38 28.5 38 18C38 10.268 31.732 4 24 4Z"
                    fill="#EF4444"
                    stroke="white"
                    strokeWidth="2"
                  />
                  {/* Pin center dot */}
                  <circle cx="24" cy="18" r="5" fill="white" />
                </svg>
              </div>
            </div>
          </div>

          {/* Loading Indicator when moving */}
          {isMoving && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-green-600" />
              <span className="text-sm font-medium text-gray-700">Memilih lokasi...</span>
            </div>
          )}

          {/* Instruction Overlay */}
          <div className="absolute top-4 left-4 right-4 md:left-4 md:right-auto md:max-w-sm">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-3 border border-gray-200">
              <p className="text-xs md:text-sm text-gray-700 font-medium mb-1">
                💡 Cara menggunakan:
              </p>
              <p className="text-xs text-gray-600">
                Geser peta dengan jari/mouse. Pin merah akan tetap di tengah menunjukkan lokasi yang dipilih.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Sheet with Address and Confirm Button */}
        <div className="bg-white border-t border-gray-200 shadow-2xl relative z-10">
          {/* Address Display */}
          <div className="px-4 md:px-6 py-4 border-b border-gray-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-1">Lokasi Dipilih:</p>
                <p className="text-sm md:text-base font-semibold text-gray-900 mb-1 line-clamp-2">
                  {address}
                </p>
                <p className="text-xs font-mono text-gray-600">
                  {currentLat.toFixed(6)}, {currentLng.toFixed(6)}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-4 md:px-6 py-3 md:py-4 flex gap-3">
            <Button
              onClick={onClose}
              variant="outline"
              className="flex-1 h-11 md:h-12 rounded-xl border-2"
            >
              Batal
            </Button>
            <Button
              onClick={handleConfirm}
              className="flex-[2] h-11 md:h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl shadow-lg font-semibold"
            >
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 mr-2" />
              Konfirmasi Lokasi Ini
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
