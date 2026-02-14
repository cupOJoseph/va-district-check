import { NextResponse } from 'next/server'

// Mock GeoJSON data for Virginia congressional districts
// This will be replaced with real data once shapefiles are processed
const mockDistrictGeoJSON = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 1, 
        REP_NAME: 'Rob Wittman',
        PARTY: 'Republican'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-77.5, 37.8], [-77.2, 37.8], [-77.2, 38.1], [-77.5, 38.1], [-77.5, 37.8]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 2, 
        REP_NAME: 'Elaine Luria',
        PARTY: 'Democrat'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-76.5, 36.8], [-76.2, 36.8], [-76.2, 37.1], [-76.5, 37.1], [-76.5, 36.8]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 3, 
        REP_NAME: 'Bobby Scott',
        PARTY: 'Democrat'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-77.1, 36.9], [-76.8, 36.9], [-76.8, 37.2], [-77.1, 37.2], [-77.1, 36.9]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 4, 
        REP_NAME: 'A. Donald McEachin',
        PARTY: 'Democrat'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-78.1, 37.1], [-77.8, 37.1], [-77.8, 37.4], [-78.1, 37.4], [-78.1, 37.1]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 5, 
        REP_NAME: 'Bob Good',
        PARTY: 'Republican'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-79.5, 37.0], [-78.8, 37.0], [-78.8, 37.8], [-79.5, 37.8], [-79.5, 37.0]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 6, 
        REP_NAME: 'Ben Cline',
        PARTY: 'Republican'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-80.2, 37.3], [-79.0, 37.3], [-79.0, 38.5], [-80.2, 38.5], [-80.2, 37.3]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 7, 
        REP_NAME: 'Abigail Spanberger',
        PARTY: 'Democrat'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-78.2, 37.5], [-77.3, 37.5], [-77.3, 38.2], [-78.2, 38.2], [-78.2, 37.5]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 8, 
        REP_NAME: 'Don Beyer',
        PARTY: 'Democrat'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-77.3, 38.7], [-77.0, 38.7], [-77.0, 39.0], [-77.3, 39.0], [-77.3, 38.7]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 9, 
        REP_NAME: 'H. Morgan Griffith',
        PARTY: 'Republican'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-83.0, 36.6], [-81.0, 36.6], [-81.0, 37.2], [-83.0, 37.2], [-83.0, 36.6]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 10, 
        REP_NAME: 'Jennifer Wexton',
        PARTY: 'Democrat'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-77.8, 38.8], [-77.3, 38.8], [-77.3, 39.2], [-77.8, 39.2], [-77.8, 38.8]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: { 
        DISTRICT: 11, 
        REP_NAME: 'Gerry Connolly',
        PARTY: 'Democrat'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-77.5, 38.6], [-77.1, 38.6], [-77.1, 38.9], [-77.5, 38.9], [-77.5, 38.6]
        ]]
      }
    }
  ]
}

export async function GET() {
  try {
    // In a real implementation, this would load from the processed GeoJSON file
    return NextResponse.json(mockDistrictGeoJSON)
  } catch (error) {
    console.error('Error serving district data:', error)
    return NextResponse.json(
      { error: 'Failed to load district data' },
      { status: 500 }
    )
  }
}