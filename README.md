# Virginia Congressional District Finder

A Next.js web application that helps Virginia residents find their congressional district by entering their address or using their current location.

## Features

- **Address Search**: Enter any Virginia address to find the congressional district
- **Geolocation**: Use your current location to automatically detect your district
- **Interactive Map**: View all Virginia congressional districts with highlighted boundaries
- **District Information**: Shows representative information for each district
- **Mobile Responsive**: Works on desktop and mobile devices

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Maps**: Leaflet with React-Leaflet
- **Geospatial**: Turf.js for point-in-polygon operations
- **Geocoding**: OpenStreetMap Nominatim API

## Data Source

Uses Virginia congressional district boundaries from December 2021, finalized by the Supreme Court of Virginia. This represents the current official redistricting data.

**Note**: Despite references to "2025 redistricting" in the original request, no evidence was found of new Virginia congressional redistricting for 2025. Congressional redistricting typically occurs once per decade following the U.S. Census.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

- `POST /api/find-district` - Find district by address or coordinates
- `GET /api/districts` - Get all district boundary data (GeoJSON)

## Development

The application currently uses mock district boundary data. To use real shapefile data:

1. Install GDAL: `brew install gdal`
2. Convert shapefiles to GeoJSON: `ogr2ogr -f GeoJSON districts.json SCV\ FINAL\ CD.shp`
3. Replace mock data in API endpoints with real GeoJSON

## Deployment

This app can be deployed on Vercel, Netlify, or any platform supporting Next.js applications.

## License

MIT License