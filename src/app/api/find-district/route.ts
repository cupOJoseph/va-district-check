import { NextRequest, NextResponse } from 'next/server'
import * as turf from '@turf/helpers'
import booleanPointInPolygon from '@turf/boolean-point-in-polygon'

// Mock district data - this will be replaced with real GeoJSON data
const mockDistricts = [
  {
    type: 'Feature',
    properties: { DISTRICT: 1, REP_NAME: 'Rob Wittman' },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [-77.5, 37.8], [-77.2, 37.8], [-77.2, 38.1], [-77.5, 38.1], [-77.5, 37.8]
      ]]
    }
  },
  {
    type: 'Feature', 
    properties: { DISTRICT: 2, REP_NAME: 'Elaine Luria' },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [-76.5, 36.8], [-76.2, 36.8], [-76.2, 37.1], [-76.5, 37.1], [-76.5, 36.8]
      ]]
    }
  },
  // Add more mock districts as needed
]

async function geocodeAddress(address: string): Promise<{ lat: number, lng: number } | null> {
  try {
    // Using a free geocoding service (Nominatim)
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address + ', Virginia')}&limit=1`
    )
    const data = await response.json()
    
    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon)
      }
    }
    return null
  } catch (error) {
    console.error('Geocoding error:', error)
    return null
  }
}

function findDistrictForPoint(lat: number, lng: number): { district: number, representative?: string } | null {
  const point = turf.point([lng, lat])
  
  for (const district of mockDistricts) {
    if (booleanPointInPolygon(point, district.geometry as any)) {
      return {
        district: district.properties.DISTRICT,
        representative: district.properties.REP_NAME
      }
    }
  }
  
  return null
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    let lat: number, lng: number, address: string

    if (body.lat && body.lng) {
      // Direct coordinates provided
      lat = body.lat
      lng = body.lng
      address = `${lat.toFixed(4)}, ${lng.toFixed(4)}`
    } else if (body.address) {
      // Address provided, need to geocode
      const coords = await geocodeAddress(body.address)
      if (!coords) {
        return NextResponse.json(
          { error: 'Unable to geocode address' },
          { status: 400 }
        )
      }
      lat = coords.lat
      lng = coords.lng
      address = body.address
    } else {
      return NextResponse.json(
        { error: 'Either address or coordinates required' },
        { status: 400 }
      )
    }

    // Check if point is in Virginia (rough bounds check)
    if (lat < 36.5 || lat > 39.5 || lng < -83.7 || lng > -75.2) {
      return NextResponse.json(
        { error: 'Location appears to be outside Virginia' },
        { status: 400 }
      )
    }

    const result = findDistrictForPoint(lat, lng)
    
    if (!result) {
      return NextResponse.json(
        { error: 'No congressional district found for this location' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      ...result,
      address,
      coordinates: [lat, lng]
    })

  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}