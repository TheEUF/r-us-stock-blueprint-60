# Changelog

All notable changes to this project will be documented in this file.

## [1.2.0] - 2025-12-25

### Added
- **Real-time Stock Prices**: Integrated FMP API to fetch real-time stock prices for all strategy lists.
  - `AnalystStockList`: Analyst ratings and targets.
  - `SeasonalStockList`: Seasonal performance data.
  - `FiveForcesStockList`: Five forces analysis data.
  - `PopularStockList`: Trending stocks.
  - `FinancialStockList`: Financial metrics based selection.
  - `MomentumStockList`: Momentum strategy selections.
  - `InstitutionalStockList`: Institutional holdings.
  - `ETFStockList`: ETF performance and data.
- **Auto-Refresh**: All strategy lists now automatically refresh prices every 60 seconds.

### Changed
- **Package Configuration**: Added `deploy` script to `package.json` for streamlined GitHub Pages deployment.

## [1.1.0] - 2025-12-18

### Added
- **Earnings Call Transcripts**: Added full transcripts for AAPL (Q4 2024) and AMD (Q3 2024).
- **Real-time Stock Prices**: Integrated FMP API to fetch real-time prices for earnings calendar.
- **News Integration**: Added real-time market news to the homepage using FMP API.
- **Portfolio**: Replaced static portfolio page with embedded external CRM system (iframe).

### Fixed
- **Date Filtering**: Fixed an issue where older earnings call data was hidden by the default date filter.
- **UI/UX**: Optimized the height of the stock list container for better readability.
- **Stock Icons**: Fixed missing stock icons in Watchlist and unified icon loading logic across the app.
- **Docker Deployment**: Simplified Dockerfile and fixed Nginx SPA routing issues.

## [1.0.0] - 2025-12-10

### Added
- Initial release of the US Stock Dashboard.
- Core features: Stock screening, technical analysis, and basic portfolio management.
