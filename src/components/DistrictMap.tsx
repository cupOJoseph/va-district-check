'use client'

import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface DistrictMapProps {
  result?: {
    district: number
    address: string
    coordinates?: [number, number]
  } | null
}

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

export default function DistrictMap({ result }: DistrictMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<L.Map | null>(null)
  const districtLayersRef = useRef<L.GeoJSON[]>([])
  const markerRef = useRef<L.Marker | null>(null)
  const [districtData, setDistrictData] = useState<any>(null)

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return

    // Initialize map centered on Virginia
    const map = L.map(mapRef.current).setView([37.5, -78.5], 7)
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map)

    mapInstance.current = map

    // Load district data
    loadDistrictData()

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
  }, [])

  const loadDistrictData = async () => {
    try {
      const response = await fetch('/api/districts')
      if (response.ok) {
        const data = await response.json()
        setDistrictData(data)
        displayDistricts(data)
      }
    } catch (error) {
      console.error('Failed to load district data:', error)
      // For now, show a placeholder message
      if (mapInstance.current) {
        L.popup()
          .setLatLng([37.5, -78.5])
          .setContent('District boundary data is being processed...')
          .openOn(mapInstance.current)
      }
    }
  }

  const displayDistricts = (geoJsonData: any) => {
    if (!mapInstance.current || !geoJsonData) return

    // Clear existing district layers
    districtLayersRef.current.forEach(layer => {
      mapInstance.current?.removeLayer(layer)
    })
    districtLayersRef.current = []

    // Add district boundaries
    const districtLayer = L.geoJSON(geoJsonData, {
      style: (feature) => ({
        fillColor: getDistrictColor(feature?.properties?.DISTRICT || 1),
        weight: 2,
        opacity: 1,
        color: '#666',
        dashArray: '3',
        fillOpacity: 0.3
      }),
      onEachFeature: (feature, layer) => {
        layer.bindPopup(`
          <div class="text-sm">
            <strong>District ${feature.properties?.DISTRICT || 'Unknown'}</strong><br/>
            ${feature.properties?.REP_NAME ? `Representative: ${feature.properties.REP_NAME}` : ''}
          </div>
        `)
      }
    }).addTo(mapInstance.current)

    districtLayersRef.current.push(districtLayer)
  }

  const getDistrictColor = (district: number): string => {
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57',
      '#FF9FF3', '#54A0FF', '#5F27CD', '#00D2D3', '#FF9F43',
      '#48CAE4'
    ]
    return colors[district % colors.length]
  }

  // Update map when result changes
  useEffect(() => {
    if (!mapInstance.current || !result) return

    // Remove existing marker
    if (markerRef.current) {
      mapInstance.current.removeLayer(markerRef.current)
    }

    // Add new marker if coordinates are available
    if (result.coordinates) {
      const [lat, lng] = result.coordinates
      const marker = L.marker([lat, lng])
        .bindPopup(`
          <div class="text-sm">
            <strong>Your Location</strong><br/>
            District: ${result.district}<br/>
            Address: ${result.address}
          </div>
        `)
        .addTo(mapInstance.current)
      
      markerRef.current = marker
      mapInstance.current.setView([lat, lng], 10)
    }

    // Highlight the found district
    if (districtData && result.district) {
      // Reset all district styles
      districtLayersRef.current.forEach(layer => {
        layer.setStyle({
          weight: 2,
          fillOpacity: 0.3
        })
      })

      // Highlight the specific district
      districtLayersRef.current.forEach(layer => {
        layer.eachLayer((feature: any) => {
          if (feature.feature?.properties?.DISTRICT === result.district) {
            feature.setStyle({
              weight: 4,
              fillOpacity: 0.7,
              color: '#3b82f6'
            })
          }
        })
      })
    }
  }, [result, districtData])

  return <div ref={mapRef} className="h-full w-full rounded-lg" />
}