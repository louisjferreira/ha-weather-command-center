# Weather Command Center

A full-screen, responsive weather command center card for Home Assistant.

[![HACS](https://img.shields.io/badge/HACS-Dashboard-41BDF5.svg)](https://www.hacs.xyz/)

## Preview

The current design target is the Weather Command Center layout shown below, including the photographic weather background, lunar panel, Windy map, wind compass, local weather-station data, and 7-day forecast.

![Weather Command Center preview](docs/weather-command-center-preview.png)

## Status

**v0.2.6 — seasonal rainfall and local short-term rain risk**

The project is being developed as a standalone Lovelace custom card with HACS distribution in mind.

## Current features

- Responsive weather command-center layout
- Current conditions and feels-like temperature
- Configurable local weather-station observations
- Wind compass / directional visualization
- Regional radar integration with RainViewer where coverage exists
- Graceful radar fallback where coverage is unavailable
- Radar timeline controls and zoom
- Home Assistant weather forecast API integration
- Up to 7 daily forecast tiles
- Seasonal rainfall from the Ecowitt gateway rain-year counter
- Local 1–3 hour rain-risk indicator with pressure-cycle adjustment
- Dynamic weather-themed backgrounds
- Bundled photographic weather backgrounds for HACS installs
- Optional photographic background URLs
- Mobile/tablet responsive layout
- Configurable Home Assistant entity mapping
- Optional Weather Underground station identifier for display/identity
- HACS-compatible distribution

## Roadmap

- Full satellite/weather-map provider abstraction
- Rich Wind Rose with historical distribution
- Hourly forecast and trend graphs
- Rain and temperature graphs
- Better automatic weather-station discovery
- Weather Underground data integration through a safe Home Assistant-side mechanism
- Animated weather backgrounds
- Visual configuration editor
- HACS default-store submission

## Installation

### Marketplace (formerly HACS) — Custom Repository

1. Open **Marketplace** (HACS on older installations).
2. Open **Dashboard**.
3. Open the three-dot menu and select **Custom repositories**.
4. Add `louisjferreira/ha-weather-command-center`.
5. Select **Dashboard** as the repository type.
6. Install **Weather Command Center**.

### Manual

Copy `dist/weather-command-center.js` into the Home Assistant `www` directory and register it as a Lovelace JavaScript module resource.

## Basic configuration

```yaml
type: custom:weather-command-center
weather_entity: weather.forecast_home
name: Home Weather
location: Marondera
```

## Wittboy / Ecowitt configuration

The card does not require a Wittboy. Any Home Assistant sensor entities can be mapped into the local observation panel.

For a Wittboy installation, use the `wittboy:` mapping so the configuration remains readable:

```yaml
type: custom:weather-command-center
weather_entity: weather.forecast_home
name: Home Weather
location: Marondera

wittboy:
  temperature: sensor.ecowitt_outdoor_temp_80bf
  humidity: sensor.ecowitt_outdoor_humidity_80bf
  pressure: sensor.ecowitt_pressure_relative
  wind_speed: sensor.ecowitt_wind_speed_80bf
  wind_direction: sensor.ecowitt_wind_direction_80bf
  wind_gust: sensor.ecowitt_wind_gust_80bf
  uv: sensor.ecowitt_uv_index_80bf
  dew_point: sensor.ecowitt_dewpoint_80bf
  rain_rate: sensor.ecowitt_rain_rate_80bf
  rain_24h: sensor.ecowitt_0x7c_80bf
  rain_season: sensor.ecowitt_yearly_rain_80bf
  absolute_pressure: sensor.ecowitt_pressure_absolute
  solar: sensor.ecowitt_solar_radiation_80bf

station_name: Wittboy
weather_underground:
  station_id: IMASHO29
```

The entity IDs above are an example based on one Ecowitt installation. Other users can substitute their own entities.

The card will use attributes from `weather_entity` for the main current conditions when dedicated entities are not supplied.

## Seasonal rainfall and local rain risk

The seasonal total comes from the Ecowitt gateway's yearly rainfall counter, whose reset month is configured under the gateway's Rainfall Season setting. For example, choose the start of your rainy season on the gateway if it differs from January; the card does not reset or alter the device. Set `wittboy.rain_season` (or `rain_season_entity`) to override the default piezo yearly sensor. The card converts inch-based totals to mm. It never substitutes a lifetime total for a season total.

The Local rain risk (next 1–3 hours) uses a deliberately qualitative, **uncalibrated** station heuristic: temperature/dew-point spread, moisture, rising dew point, changing daytime sunlight, increasing gusts, and a pressure anomaly. It compares the latest three-hour absolute-pressure change with the median change at the same time over the previous three days, requiring at least two historical comparisons. This helps avoid mistaking routine daily pressure cycles for an approaching storm. If Recorder history is absent, that trend is excluded and the card labels the estimate as limited. Current rain detected by a configured rain-state sensor or nonzero rain rate is shown as an observation, not a forecast.

The risk bands are Low, Moderate and High. They are not probabilities or severe-weather warnings; local ground sensors cannot measure the atmospheric lift or instability needed for thunderstorms. Real provider rain probabilities remain separate in the daily forecast. Missing or stale core observations display Unavailable. No external data upload or additional integration is needed.

Optional mappings: `wittboy.absolute_pressure` or `absolute_pressure_entity`; `wittboy.rain_state` or `rain_state_entity`. Use the absolute pressure sensor for trends to avoid sea-level calibration jumps.

## Radar

Radar is enabled by default and uses RainViewer's public weather-map endpoint where regional radar coverage exists. The card automatically uses the Home Assistant latitude and longitude to centre the map.

Ground-radar coverage is not available everywhere. In locations such as Zimbabwe where RainViewer does not provide useful radar coverage, the card intentionally displays a clear fallback rather than showing misleading empty radar imagery.

```yaml
radar: false
```

can be used to disable the panel if desired.

## Dynamic backgrounds

The release includes bundled weather backgrounds under `backgrounds/`. They are loaded automatically from the Weather Command Center GitHub release:

```text
https://cdn.jsdelivr.net/gh/louisjferreira/weather-command-center@main/backgrounds/<background>.jpg
```

Optional background images can also be supplied without changing the card source:

```yaml
background_urls:
  sunny: /local/weather/sunny.jpg
  partlycloudy: /local/weather/partly-cloudy.jpg
  cloudy: /local/weather/cloudy.jpg
  rainy: /local/weather/rain.jpg
  storm: /local/weather/storm.jpg
  clear-night: /local/weather/night.jpg
```

The card falls back to built-in gradients when no image is supplied.

## Development

```text
src/     Source implementation
dist/    HACS/browser distribution
scripts/ Build helpers
backgrounds/ Bundled photographic backgrounds
docs/    Project documentation and preview assets
```

The GitHub Actions build workflow regenerates `dist/weather-command-center.js` whenever the source changes.

## License

MIT
