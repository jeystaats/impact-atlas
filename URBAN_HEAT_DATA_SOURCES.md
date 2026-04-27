# Urban Heat Data Sources & APIs

Comprehensive research on available open data APIs and datasets for urban heat island analysis.

---

## 1. Land Surface Temperature (LST) APIs

### MODIS Land Surface Temperature
**Source:** NASA/USGS via Google Earth Engine

- **Product:** MOD11A1 V6.1 (Terra) and MYD11A1 (Aqua)
- **Spatial Resolution:** 1 km
- **Temporal Resolution:** Daily (both day and night observations)
- **Coverage:** Global, February 24, 2000 - present
- **Data Format:** GeoTIFF, Cloud-Optimized GeoTIFF (COG)
- **API Access:**
  - Google Earth Engine: `ee.ImageCollection("MODIS/061/MOD11A1")`
  - NASA Earthdata: https://earthdata.nasa.gov/
  - AppEEARS: https://appeears.earthdatacloud.nasa.gov/
- **Bands:**
  - LST_Day_1km (Daytime surface temperature)
  - LST_Night_1km (Nighttime surface temperature)
  - QC_Day/QC_Night (Quality control flags)
  - Emis_31, Emis_32 (Emissivity bands)
- **Update Frequency:** Daily
- **License:** Free and open (no restrictions on use)

**Use Cases:** Urban heat island mapping, temporal heat analysis, day/night temperature differentials

---

### Landsat Surface Temperature
**Source:** USGS/NASA

- **Product:** Landsat Collection 2 Level-2 Surface Temperature
- **Satellites:** Landsat 4-9 (current: Landsat 8 & 9)
- **Spatial Resolution:** 30 meters (resampled from 100m thermal bands)
- **Temporal Resolution:** 16-day revisit (8 days with Landsat 8+9 combined)
- **Coverage:** Global, 1982-present (varies by satellite)
- **Data Format:** GeoTIFF
- **API Access:**
  - Google Earth Engine: `ee.ImageCollection("LANDSAT/LC08/C02/T1_L2")`
  - USGS EarthExplorer: https://earthexplorer.usgs.gov/
  - AWS Open Data Registry: Landsat collections
- **Bands:**
  - ST_B10 (Surface Temperature in Kelvin, 10.60-11.19 μm)
  - ST_QA (Quality assessment)
  - ST_ATRAN (Atmospheric transmittance)
  - ST_EMIS (Emissivity)
  - ST_CDIST (Cloud distance)
- **Processing:** Available 24-72 hours after scene acquisition
- **License:** Free and open (USGS open data policy since 2008)

**Use Cases:** High-resolution urban heat mapping, neighborhood-scale analysis, change detection

---

### ECOSTRESS
**Source:** NASA Jet Propulsion Laboratory

- **Product:** ECOSTRESS Land Surface Temperature & Emissivity
- **Platform:** International Space Station
- **Spatial Resolution:** 70m × 38m
- **Temporal Resolution:** Variable (non-sun-synchronous orbit)
- **Coverage:** Global (52°N to 52°S)
- **Data Format:** HDF5, GeoTIFF
- **API Access:**
  - NASA Earthdata: https://www.earthdata.nasa.gov/centers/lp-daac
  - AppEEARS: https://appeears.earthdatacloud.nasa.gov/
- **Unique Features:**
  - Highest spatial resolution thermal satellite data
  - Variable overpass times capture diurnal cycle
  - Multiple observations per day in some locations
- **License:** Free and open

**Use Cases:** Fine-scale urban heat mapping, building-level analysis, diurnal temperature patterns

---

### Sentinel-3 SLSTR
**Source:** European Space Agency (Copernicus)

- **Product:** Sentinel-3 Sea and Land Surface Temperature Radiometer
- **Spatial Resolution:** 500m (nadir), 1km (oblique)
- **Temporal Resolution:** Daily (with Sentinel-3A and 3B constellation)
- **Coverage:** Global
- **Data Format:** NetCDF
- **API Access:**
  - Copernicus Data Space: https://dataspace.copernicus.eu/
  - Google Earth Engine: `ee.ImageCollection("COPERNICUS/S3/SLSTR")`
  - AWS Open Data Registry
- **Bands:** Multiple thermal infrared channels (3.7, 10.8, 12 μm)
- **License:** Free and open (Copernicus data policy)

**Use Cases:** Regional heat analysis, thermal monitoring, complementary to higher-resolution data

---

## 2. Building & Infrastructure Data

### OpenStreetMap (OSM)
**Source:** Community-contributed geospatial database

- **Data Types:**
  - Building footprints (`building=*`)
  - Building heights (`building:levels=*`, `height=*`)
  - Building materials (`building:material=*`, `roof:material=*`)
  - Surface types (`surface=*`)
  - Land use categories
  - Parking lots (`amenity=parking`)
  - Green spaces (`leisure=park`, `landuse=grass`)
- **Coverage:** Global (quality varies by region)
- **Data Format:** XML, JSON, PBF
- **API Access:**
  - Overpass API: https://overpass-api.de/api/interpreter
  - Overpass Turbo (web interface): https://overpass-turbo.eu/
  - Bulk downloads: https://planet.openstreetmap.org/
- **Update Frequency:** Real-time (community contributions)
- **License:** ODbL (Open Database License)

**Key Tags for Heat Analysis:**
- **Impervious Surfaces:** `surface=asphalt`, `surface=concrete`, `surface=paved`
- **Permeable Surfaces:** `surface=grass`, `surface=gravel`, `grass_paver`
- **Building Materials:** `brick`, `concrete`, `metal`, `glass`, `wood`
- **Roof Materials:** `roof:material=concrete`, `roof:material=metal`, `roof:material=tiles`

**Example Overpass Query:**
```
[out:json];
area[name="San Francisco"];
(
  way["building"](area);
  way["surface"="asphalt"](area);
  way["amenity"="parking"](area);
);
out geom;
```

**Use Cases:** Urban surface analysis, impervious surface mapping, building material inventory

---

### Microsoft Building Footprints
**Source:** Microsoft AI for Earth

- **Coverage:**
  - United States: All 50 states + DC (129.6M buildings)
  - Canada: 12.3M buildings
  - Global: 1B+ buildings (various regions)
- **Data Format:** GeoJSON
- **Spatial Accuracy:** ~1-3 meters
- **Coordinate System:** EPSG:4326 (WGS84)
- **API Access:**
  - Direct download: https://github.com/microsoft/USBuildingFootprints
  - Azure Open Datasets
  - Esri vector tiles
- **Update Frequency:** Periodic (last major US update: July 2018)
- **File Size:** 22 MiB (DC) to 3.35 GiB (California)
- **License:** ODbL (Open Database License)

**Use Cases:** Building density analysis, urban morphology, rooftop solar potential, heat exposure

---

### Google Building Footprints (Open Buildings)
**Source:** Google AI

- **Coverage:** Africa, South Asia, Southeast Asia, Latin America (500M+ buildings)
- **Data Format:** GeoJSON, Shapefile, CSV
- **Confidence Score:** Each building has ML confidence rating
- **API Access:**
  - BigQuery: `google_open_buildings.open_buildings_spatial_monthly`
  - Direct download: https://sites.research.google/open-buildings/
- **License:** CC-BY 4.0
- **Update Frequency:** Periodic updates

**Use Cases:** Building density in developing regions, heat exposure mapping

---

## 3. Demographic & Social Vulnerability Data

### US Census Bureau API
**Source:** US Census Bureau

- **Datasets:**
  - Decennial Census (2020, 2010, etc.)
  - American Community Survey (ACS) 5-year and 1-year estimates
  - Population Estimates Program
- **Variables:**
  - Population density
  - Age demographics (elderly populations: 65+ years)
  - Income and poverty status
  - Race and ethnicity
  - Housing characteristics
- **Geographic Levels:** Nation, state, county, tract, block group, block
- **Data Format:** JSON, CSV
- **API Access:**
  - Census API: https://api.census.gov/data.html
  - API key required (free)
- **Update Frequency:** Annual (ACS), decennial (Census)
- **License:** Public domain

**Example API Call:**
```
https://api.census.gov/data/2021/acs/acs5?get=B01001_001E,B19013_001E,B01002_001E&for=tract:*&in=state:06
```
(Gets total population, median income, median age for all tracts in California)

**Use Cases:** Heat vulnerability indices, environmental justice analysis, elderly population mapping

---

### NHGIS (National Historical GIS)
**Source:** University of Minnesota IPUMS

- **Coverage:** US census data from 1790-present
- **Data Types:** Summary tables, time series, GIS boundary files
- **Geographic Levels:** All census geographies
- **Data Format:** CSV, Shapefile, GeoPackage
- **API Access:** Web interface (no public API currently)
- **Special Features:**
  - Environmental summaries
  - Harmonized geographic boundaries over time
- **License:** Free for research and educational use

**Use Cases:** Historical demographic change, longitudinal heat vulnerability studies

---

### CDC/ATSDR Social Vulnerability Index (SVI)
**Source:** Centers for Disease Control and Prevention

- **Coverage:** US (all census tracts)
- **Data Format:** CSV, Shapefile, Geodatabase
- **Update Frequency:** Annual (based on ACS 5-year estimates)
- **Themes:**
  1. Socioeconomic Status
  2. Household Composition & Disability
  3. Minority Status & Language
  4. Housing Type & Transportation
- **API Access:**
  - Download: https://www.atsdr.cdc.gov/placeandhealth/svi/data_documentation_download.html
  - Interactive map viewer
- **License:** Public domain

**Use Cases:** Heat vulnerability assessment, health equity analysis, emergency planning

---

### EPA EJScreen
**Source:** US Environmental Protection Agency

- **Coverage:** US (block group level)
- **Data Types:**
  - Environmental indicators
  - Demographic indicators
  - EJ indexes (environmental + demographic)
- **Variables:**
  - Low income population
  - People of color
  - Limited English speaking
  - Less than high school education
  - Under age 5 and over age 64
- **Data Format:** CSV, Shapefile, REST API
- **API Access:**
  - Web mapping service
  - Bulk data downloads
- **Update Frequency:** Annual
- **License:** Public domain

**Use Cases:** Environmental justice analysis, cumulative impact assessment, heat equity mapping

---

### WorldPop
**Source:** University of Southampton

- **Coverage:** Global population data (focus on LMICs)
- **Spatial Resolution:** 100m, 1km
- **Data Types:**
  - Population density
  - Age-sex disaggregated populations
  - Pregnancy estimates
  - Births
- **Data Format:** GeoTIFF
- **API Access:**
  - FTP downloads
  - WorldPop Hub API
- **Update Frequency:** Annual
- **License:** CC-BY 4.0

**Use Cases:** Population exposure to heat, vulnerable population mapping (global)

---

## 4. Real-Time Temperature Networks

### Open-Meteo
**Source:** Open-Meteo.com

- **Coverage:** Global
- **Data Types:**
  - Current weather conditions
  - Hourly forecasts (7 days)
  - Historical weather data (80+ years)
- **Spatial Resolution:** 1-11 km (varies by location)
- **Variables:** Temperature, humidity, wind, precipitation, solar radiation
- **Data Format:** JSON, CSV
- **API Access:**
  - Free API (no key required): https://api.open-meteo.com/v1/forecast
  - 10,000 calls/day free tier
  - Paid subscriptions for higher volume
- **Update Frequency:** Hourly
- **License:** Free for non-commercial use

**Example API Call:**
```
https://api.open-meteo.com/v1/forecast?latitude=37.7749&longitude=-122.4194&hourly=temperature_2m,relativehumidity_2m&temperature_unit=fahrenheit
```

**Use Cases:** Real-time urban heat monitoring, heat wave tracking, forecast integration

---

### Weather Underground PWS Network
**Source:** Weather Underground (IBM)

- **Coverage:** Global (500,000+ personal weather stations)
- **Data Types:** Temperature, humidity, wind, precipitation, pressure
- **API Access:**
  - Weather Underground API (paid): https://www.wunderground.com/weather/api
  - Historical data available
- **Update Frequency:** 5-minute intervals (typical)
- **Pricing:** Tiered pricing (free tier limited)

**Use Cases:** Hyper-local temperature monitoring, citizen science networks, microclimate analysis

---

### NOAA ISD (Integrated Surface Database)
**Source:** NOAA National Centers for Environmental Information

- **Coverage:** Global (35,000+ stations)
- **Temporal Coverage:** 1901-present
- **Data Types:**
  - Temperature and dew point
  - Wind speed and direction
  - Pressure
  - Precipitation
  - Cloud cover
- **Data Format:** ASCII (fixed-width), CSV, ISDLite
- **API Access:**
  - HTTPS direct download: https://www.ncei.noaa.gov/data/global-hourly/
  - Climate Data Online (CDO) API: https://www.ncdc.noaa.gov/cdo-web/webservices/v2
  - OGC web services (WMS, WFS, WCS)
- **Update Frequency:** Hourly observations, daily updates
- **License:** Public domain

**CDO API Example:**
```
https://www.ncdc.noaa.gov/cdo-web/api/v2/data?datasetid=GHCND&locationid=CITY:US060007&startdate=2023-01-01&enddate=2023-12-31&datatypeid=TMAX&limit=1000
```
(Requires API token)

**Use Cases:** Historical temperature analysis, heat wave frequency, climate baseline

---

### NOAA Climate Data Online (CDO)
**Source:** NOAA NCEI

- **Datasets:**
  - Global Historical Climatology Network (GHCN-Daily)
  - Global Summary of the Day (GSOD)
  - Normals (1991-2020)
  - Severe weather data
- **Coverage:** Global, varies by dataset
- **API Access:**
  - REST API: https://www.ncdc.noaa.gov/cdo-web/webservices/v2
  - Requires free API token
  - Rate limit: 1,000 requests/day, 5 requests/second
- **Data Format:** JSON, CSV
- **License:** Public domain

**Use Cases:** Long-term temperature trends, heat wave analysis, climate normals

---

## 5. Historical Climate & Projections

### NOAA Climate at a Glance
**Source:** NOAA NCEI

- **Coverage:**
  - US: 1895-present (contiguous), 1925+ (Alaska), 1991+ (Hawaii)
  - Global: 1901-present
- **Spatial Levels:** Global, national, state, county, city, climate division
- **Data Types:**
  - Temperature (monthly, seasonal, annual)
  - Precipitation
  - Drought indices
- **Data Format:** CSV, JSON, visualization tools
- **API Access:**
  - Web interface with data download
  - Integration with CDO API
- **Update Frequency:** Monthly
- **License:** Public domain

**Use Cases:** Historical temperature trends, heat wave frequency analysis, climate baseline establishment

---

### CMIP6 Climate Projections
**Source:** World Climate Research Programme

- **Coverage:** Global climate model projections
- **Scenarios:** SSP1-2.6, SSP2-4.5, SSP3-7.0, SSP5-8.5
- **Variables:** Temperature, precipitation, humidity, many others
- **Temporal Coverage:** Historical (1850-2014), projections (2015-2100)
- **Spatial Resolution:** Varies by model (typically 50-250 km)
- **Data Format:** NetCDF
- **API Access:**
  - Earth System Grid Federation (ESGF): https://esgf-node.llnl.gov/
  - Google Cloud: `gs://cmip6`
  - AWS Open Data Registry
- **License:** Varies by model/institution

**Use Cases:** Future heat projections, climate change impact assessment, adaptation planning

---

### NOAA US Climate Resilience Toolkit
**Source:** NOAA

- **Tools:**
  - Climate Explorer (future projections by county)
  - Maps and data visualizations
  - Assessment tools
- **Coverage:** United States
- **Data Sources:** CMIP5/CMIP6 downscaled projections
- **Spatial Level:** County-level
- **API Access:** Web-based tools (limited programmatic access)
- **License:** Public domain

**Use Cases:** Local climate projections, heat planning, community engagement

---

### NASA NEX-GDDP (Downscaled Climate Projections)
**Source:** NASA Earth Exchange

- **Coverage:** Global
- **Spatial Resolution:** 25 km (0.25°)
- **Models:** 21 CMIP5 models, 35 CMIP6 models
- **Variables:** Tasmax, Tasmin, Pr (temperature and precipitation)
- **Temporal Coverage:** 1950-2100
- **Data Format:** NetCDF
- **API Access:**
  - AWS Open Data Registry: `s3://nex-gddp-cmip6/`
  - Google Earth Engine (CMIP5): `ee.ImageCollection("NASA/NEX-GDDP")`
- **License:** Open access

**Use Cases:** Downscaled urban climate projections, heat wave frequency forecasting

---

## 6. Additional Satellite & Earth Observation Data

### Sentinel-2
**Source:** European Space Agency (Copernicus)

- **Spatial Resolution:** 10m (visible), 20m (red edge/NIR), 60m (atmospheric)
- **Temporal Resolution:** 5 days (with S2A + S2B)
- **Coverage:** Global land surface
- **Bands:** 13 multispectral bands (443-2190 nm)
- **Data Format:** JPEG2000, GeoTIFF, COG
- **API Access:**
  - Copernicus Data Space
  - Google Earth Engine: `ee.ImageCollection("COPERNICUS/S2_SR")`
  - AWS Open Data Registry: `s3://sentinel-s2-l2a`
  - Microsoft Planetary Computer
- **License:** Free and open (Copernicus)

**Use Cases:** Vegetation mapping (NDVI), urban green space, albedo estimation, land cover

---

### NASA POWER
**Source:** NASA Prediction of Worldwide Energy Resources

- **Coverage:** Global
- **Spatial Resolution:** 0.5° × 0.625° (approximately 50 km)
- **Variables:**
  - Solar irradiance
  - Temperature (2m)
  - Humidity
  - Wind speed
  - Precipitation
- **Temporal Coverage:** 1981-present
- **Temporal Resolution:** Hourly, daily, monthly, climatology
- **Data Format:** JSON, CSV, NetCDF
- **API Access:**
  - REST API: https://power.larc.nasa.gov/api/
  - No API key required
  - AWS Open Data Registry
- **Update Frequency:** Near real-time
- **License:** Free and open

**Example API Call:**
```
https://power.larc.nasa.gov/api/temporal/daily/point?parameters=T2M,RH2M&community=RE&longitude=-122.4194&latitude=37.7749&start=20230101&end=20231231&format=JSON
```

**Use Cases:** Solar radiation for heat modeling, meteorological inputs, energy balance

---

### MERRA-2 (Modern-Era Retrospective analysis)
**Source:** NASA Global Modeling and Assimilation Office

- **Coverage:** Global atmospheric reanalysis
- **Spatial Resolution:** 0.5° × 0.625° (approximately 50 km)
- **Temporal Coverage:** 1980-present
- **Temporal Resolution:** Hourly, 3-hourly, monthly
- **Variables:**
  - Temperature (multiple levels)
  - Humidity
  - Wind
  - Radiation
  - Surface fluxes
- **Data Format:** NetCDF
- **API Access:**
  - NASA Earthdata: https://disc.gsfc.nasa.gov/datasets?project=MERRA-2
  - AWS Open Data Registry
  - Google Earth Engine (limited)
- **License:** Free and open

**Use Cases:** Urban heat modeling inputs, atmospheric boundary layer analysis, wind patterns

---

### NOAA GOES-R Series
**Source:** NOAA

- **Satellites:** GOES-16, GOES-17, GOES-18, GOES-19 (geostationary)
- **Coverage:** Americas, Atlantic, Pacific
- **Temporal Resolution:** 5-15 minutes (full disk), 30 seconds (mesoscale)
- **Spatial Resolution:** 0.5-2 km (visible/NIR), 2 km (thermal)
- **Channels:** 16 spectral bands including thermal infrared
- **Data Format:** NetCDF
- **API Access:**
  - NOAA Big Data Program (AWS, Google Cloud, Azure)
  - NOAA CLASS (Comprehensive Large Array-data Stewardship System)
- **License:** Public domain

**Use Cases:** Real-time thermal monitoring, cloud-free LST, diurnal temperature cycles

---

## 7. Urban & Land Cover Datasets

### Global Human Settlement Layer (GHSL)
**Source:** European Commission Joint Research Centre

- **Products:**
  - Built-up area (GHS-BUILT-S)
  - Population density (GHS-POP)
  - Settlement model (GHS-SMOD)
  - Built-up characteristics
- **Coverage:** Global
- **Spatial Resolution:** 10m, 100m, 1km (varies by product)
- **Temporal Epochs:** 1975, 1990, 2000, 2014, 2020
- **Data Format:** GeoTIFF
- **API Access:**
  - Download: https://human-settlement.emergency.copernicus.eu/
  - Google Earth Engine: `ee.ImageCollection("JRC/GHSL/P2023A/GHS_BUILT_S")`
- **License:** CC-BY 4.0

**Use Cases:** Urban extent mapping, built-up density, population exposure, urbanization analysis

---

### ESA WorldCover
**Source:** European Space Agency

- **Coverage:** Global land cover (10m resolution)
- **Classes:** 11 land cover types (including built-up, trees, grassland, water)
- **Temporal Coverage:** 2020, 2021
- **Data Format:** GeoTIFF (COG)
- **API Access:**
  - ESA WorldCover portal
  - AWS Open Data Registry
- **License:** CC-BY 4.0

**Use Cases:** Urban vs. natural land cover, green space mapping, impervious surface estimation

---

### USGS NLCD (National Land Cover Database)
**Source:** US Geological Survey

- **Coverage:** Conterminous US, Alaska, Hawaii, Puerto Rico
- **Spatial Resolution:** 30m
- **Products:**
  - Land cover (20+ classes)
  - Impervious surface (percentage)
  - Tree canopy (percentage)
- **Temporal Coverage:** 2001, 2004, 2006, 2008, 2011, 2013, 2016, 2019, 2021
- **Data Format:** GeoTIFF
- **API Access:**
  - Multi-Resolution Land Characteristics Consortium
  - USGS Earth Explorer
  - Google Earth Engine: `ee.ImageCollection("USGS/NLCD_RELEASES/2021_REL/NLCD")`
- **License:** Public domain

**Use Cases:** Impervious surface mapping, urban land cover, tree canopy analysis, change detection

---

## 8. Health & Vulnerability Indices

### WHO Global Health Observatory
**Source:** World Health Organization

- **Data Topics:**
  - Excessive heat health outcomes
  - Heat-related mortality
  - Environmental health
  - Climate and health
- **Coverage:** Global (country-level)
- **Data Format:** JSON, CSV, Excel
- **API Access:**
  - GHO OData API: https://www.who.int/data/gho/info/gho-odata-api
  - Athena API
- **License:** Open access (citation required)

**Use Cases:** Heat-related health outcomes, international comparisons, vulnerability assessment

---

### CIESIN SEDAC (Socioeconomic Data and Applications Center)
**Source:** Columbia University / NASA

- **Datasets:**
  - Gridded Population of the World (GPW)
  - Global Urban Heat Island (UHI) Data Set
  - Climate change vulnerability indices
  - Poverty mapping
- **Coverage:** Global
- **Spatial Resolution:** Varies (typically 1 km - 1°)
- **Data Format:** GeoTIFF, NetCDF, CSV
- **API Access:**
  - Web downloads: https://sedac.ciesin.columbia.edu/
  - Some datasets available via Google Earth Engine
- **License:** Varies by dataset (typically CC-BY 4.0)

**Use Cases:** Population-weighted heat exposure, vulnerability mapping, urban-rural heat differences

---

## Summary Table: Data Source Characteristics

| Category | Source | Resolution | Coverage | Update Freq | API Available | License |
|----------|--------|------------|----------|-------------|---------------|---------|
| **LST** | MODIS | 1 km | Global | Daily | Yes (GEE) | Open |
| **LST** | Landsat 8/9 | 30 m | Global | 8 days | Yes (GEE, USGS) | Open |
| **LST** | ECOSTRESS | 70 m | 52°N-52°S | Variable | Yes (AppEEARS) | Open |
| **LST** | Sentinel-3 | 500 m | Global | Daily | Yes (Copernicus) | Open |
| **Buildings** | OSM | Vector | Global | Real-time | Yes (Overpass) | ODbL |
| **Buildings** | MS Footprints | Vector | US, Canada, Global | Periodic | No (bulk DL) | ODbL |
| **Demographics** | US Census | Tract/Block | US | Annual | Yes (REST) | Public Domain |
| **Demographics** | WorldPop | 100 m | Global | Annual | Yes (API/FTP) | CC-BY 4.0 |
| **Vulnerability** | CDC SVI | Tract | US | Annual | No (bulk DL) | Public Domain |
| **Vulnerability** | EPA EJScreen | Block Group | US | Annual | Yes (REST) | Public Domain |
| **Weather** | Open-Meteo | 1-11 km | Global | Hourly | Yes (REST) | Free non-comm |
| **Weather** | NOAA ISD | Station | Global | Hourly | Yes (CDO API) | Public Domain |
| **Climate** | CMIP6 | 50-250 km | Global | Scenarios | Yes (ESGF, AWS) | Varies |
| **Climate** | NEX-GDDP | 25 km | Global | Scenarios | Yes (AWS, GEE) | Open |
| **Land Cover** | GHSL | 10-100 m | Global | Epochs | Yes (GEE) | CC-BY 4.0 |
| **Land Cover** | NLCD | 30 m | US | 2-3 years | Yes (GEE) | Public Domain |

---

## Recommended Integration Strategy

### For Urban Heat Analysis Platform:

**High Priority (Immediate Integration):**
1. **MODIS MOD11A1** - Baseline daily LST (Google Earth Engine)
2. **Landsat 8/9 ST** - High-resolution urban heat mapping (Google Earth Engine)
3. **OpenStreetMap** - Building footprints, surface materials (Overpass API)
4. **US Census API** - Demographics and vulnerability (Direct API)
5. **Open-Meteo** - Real-time temperature and forecasts (Direct API)

**Medium Priority (Phase 2):**
6. **Microsoft Building Footprints** - Enhanced building database
7. **NLCD Impervious Surface** - Urban surface characterization
8. **CDC Social Vulnerability Index** - Pre-computed vulnerability scores
9. **NOAA Climate at a Glance** - Historical temperature trends
10. **NASA POWER** - Solar radiation and meteorological inputs

**Advanced Features (Phase 3):**
11. **ECOSTRESS** - Very high resolution thermal (where available)
12. **Sentinel-2** - Vegetation/NDVI for green space analysis
13. **NEX-GDDP** - Future climate projections
14. **GHSL** - Global built-up area and population
15. **WHO/SEDAC** - Health outcomes and international data

---

## Data Access Best Practices

### API Rate Limits & Fair Use:
- **Google Earth Engine:** 50,000 requests/day (authenticated users)
- **US Census API:** 500 calls/day without key, unlimited with key
- **Open-Meteo:** 10,000 calls/day (free tier)
- **NOAA CDO:** 1,000 requests/day, 5 requests/second
- **Overpass API:** Fair use policy (complex queries may be throttled)

### Caching Strategy:
- **Static Data:** Buildings, demographics → Cache locally
- **Historical LST:** Download and archive by region
- **Real-time Weather:** Cache for 15-60 minutes
- **Projections:** Download once, update annually

### Cloud-Optimized Workflows:
- Use **Cloud-Optimized GeoTIFFs (COG)** from AWS/GCP when available
- Leverage **Google Earth Engine** for large-scale analysis
- Consider **Microsoft Planetary Computer** for STAC-based workflows
- Use **Zarr/NetCDF** for multidimensional climate data

---

## Attribution & Citations

When using these data sources, ensure proper attribution:

- **NASA/USGS:** "Landsat data courtesy of the U.S. Geological Survey"
- **Copernicus:** "Contains modified Copernicus Sentinel data [Year]"
- **OpenStreetMap:** "© OpenStreetMap contributors"
- **Microsoft:** "Microsoft Building Footprints, Licensed under ODbL"
- **NOAA:** "NOAA National Centers for Environmental Information"

---

## Additional Resources

### Documentation & Tutorials:
- Google Earth Engine Guides: https://developers.google.com/earth-engine/guides
- NASA Earthdata Tutorials: https://www.earthdata.nasa.gov/learn
- USGS Landsat Training: https://www.usgs.gov/landsat-missions/landsat-science-products
- OSM Overpass Turbo: https://overpass-turbo.eu/ (interactive query builder)

### Community & Support:
- GEE Developers Forum: https://groups.google.com/g/google-earth-engine-developers
- OSM Community Forum: https://community.openstreetmap.org/
- NOAA Climate Services: https://www.climate.gov/
- NASA Earthdata Forum: https://forum.earthdata.nasa.gov/

---

*Last Updated: December 2024*
