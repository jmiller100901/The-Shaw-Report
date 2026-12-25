// Friday Finance — Week of December 25, 2026
// Rewritten each Friday by the auto-update. Schema and limits are enforced
// by validate-data.js — run `node validate-data.js` before committing.

const FRIDAY_FINANCE = {
    date: "December 25, 2026",
    date_short: "12.25.26",

    quote: {
        text: "The four most dangerous words in investing are: 'this time it's different.'",
        author: "John Templeton"
    },

    // 10-12 symbols. Always SPX, DJIA, IXIC. Live Finnhub data overwrites on page load.
    ticker_bar: [
        { symbol: "SPX",   price: "7,378",   change_pct:  0.82 },
        { symbol: "DJIA",  price: "50,106",  change_pct:  0.65 },
        { symbol: "IXIC",  price: "25,029",  change_pct:  1.14 },
        { symbol: "NVDA",  price: "—",       change_pct:  4.40 },
        { symbol: "AMD",   price: "—",       change_pct:  2.50 },
        { symbol: "AVGO",  price: "—",       change_pct:  2.80 },
        { symbol: "LUV",   price: "—",       change_pct:  3.80 },
        { symbol: "AAL",   price: "—",       change_pct:  2.10 },
        { symbol: "UAL",   price: "—",       change_pct:  2.20 },
        { symbol: "IP",    price: "—",       change_pct:  0.00 },
        { symbol: "GFF",   price: "—",       change_pct:  0.00 }
    ],

    stories: [
        {
            headline: "Core inflation hits its highest since 2023 as the Fed's hike path stays open",
            body: "The Fed's preferred inflation gauge showed prices up <b>3.8%</b> in November from a year earlier, slightly worse than economists expected. Core prices, which strip out food and energy, rose <b>3.4%</b>, the highest since November 2023. On the month, headline prices rose 0.1% and core rose 0.2%. Consumer spending rose 0.4%, while personal income growth slowed to 0.3%. Third-quarter GDP was confirmed at a 4.3% annual pace. The Fed raised its key rate to 4.00%-4.25% on December 9 and projects two more hikes in 2027. Wall Street now expects at least two increases next year, and the next decision is January 27.",
            jsc_angle: "Another round of hikes would lift SOFR and prime again. Floating-rate construction loans should be modeled with higher rates through 2027.",
            source: { name: "StockAnalysis", title: "US PCE inflation eases from 3.9% to 3.8% in November as core rate climbs to 3.4%, highest since 2023", url: "https://stockanalysis.com/news/us-pce-inflation-november-2026/" },
            date: "2026-12-23"
        },
        {
            headline: "The 10-year Treasury yield climbs above 5%, up from 4.84% a week earlier",
            body: "The 10-year Treasury yield reached <b>5.03%</b> on Wednesday, up from 5.02% the day before and <b>4.84%</b> a little over a week earlier. Yields are near their recent highs. That has pushed mortgage rates up and hurt housing. New home sales unexpectedly weakened in November. Orders for durable goods also fell more than expected. Even so, stocks rose, with the S&P 500 up about 0.8% after its first loss in five days.",
            jsc_angle: "A 5% benchmark raises the cost of permanent takeout financing, not just construction debt. Buyers and lenders will price that in on every industrial deal.",
            source: { name: "AP via Korea Times", title: "Wall Street drifts higher in its last full day of trading this week", url: "https://koreatimes.co.kr/world/20261224/wall-street-drifts-higher-in-its-last-full-day-of-trading-this-week" },
            date: "2026-12-23"
        },
        {
            headline: "Congress passes chip export curbs 331-0 and chip stocks sell off",
            body: "The House passed the Export Controls Modernization Act of 2026 by <b>331-0</b> on December 21. The Senate had already approved it, so it now goes to President Trump. The bill would bar licensing of the most powerful data center AI chips to China. It also requires 15 days' notice to Congress before other advanced chip licenses and adds a location-verification feature to exported chips. Nvidia fell about <b>4.6%</b> on Tuesday and the Nasdaq dropped more than 1%. China's Ministry of Commerce warned it would take countermeasures. Chip stocks bounced on Wednesday, with Nvidia up 4.4%.",
            jsc_angle: "Tech-driven swings feed into credit sentiment and deal timing. Direct exposure for a logistics and manufacturing landlord is limited.",
            source: { name: "StockAnalysis", title: "Nvidia falls 4.7% premarket and AMD drops 4.8% as House sends chip export curbs to Trump", url: "https://stockanalysis.com/news/chip-stocks-fall-house-export-bill/" },
            date: "2026-12-22"
        },
        {
            headline: "U.S. and China extend their trade truce six months, to July 10",
            body: "Treasury Secretary Scott Bessent said the two countries agreed to extend their trade truce to <b>July 10</b>. In a joint statement with Trade Representative Jamieson Greer, he said the extension avoids unnecessary disruption to the economy. The S&P 500 closed Wednesday at <b>7,378.44</b>, the Dow at 50,106.46 and the Nasdaq at 25,028.96. Brent crude fell 3.5% after President Trump said there is no immediate plan for new military action against Iran. Airline stocks rose, led by Southwest at 3.8%.",
            jsc_angle: "Tariff stability through mid-year helps import-dependent tenants plan inventory and space. It also supports Texas port and logistics volumes.",
            source: { name: "Commonwealth Bank (AAP)", title: "Chip stocks rebound to lift Wall Street before Christmas", url: "https://www.commbank.com.au/articles/newsroom/2026/12/chip-stocks-rebound-lift-wall-street.html" },
            date: "2026-12-23"
        },
        {
            headline: "Industrial construction starts near a record 400 million square feet",
            body: "Industrial starts reached <b>362.9 million SF</b> through November, more than any full year from 2023 to 2025. Space under construction rose to 512.6 million SF, up 43% since January. About one-fifth of starts are data centers. National vacancy fell half a point to <b>9.2%</b>, and in-place rents rose 5.6% from a year earlier. New leases averaged only 72 cents a foot above existing rents, the thinnest premium Yardi has recorded this decade. Industrial sales reached $96 billion through November.",
            jsc_angle: "Tight pricing power on new leases means rent growth will come mostly from renewals. New supply is back, so lease-up speed matters.",
            source: { name: "CRE Daily", title: "Industrial Construction Rebounds With 363M SF of Starts", url: "https://www.credaily.com/briefs/industrial-construction-rebounds-with-363m-sf-of-starts/" },
            date: "2026-12-22"
        }
    ],

    watch_next_week: [
        { when: "Mon Dec 28", what: "<b>U.S. markets reopen.</b> Watch whether chips hold their rebound after the China export bill and whether the 10-year stays above 5%." },
        { when: "Wed Dec 30", what: "<b>Fed minutes from the December 9 meeting.</b> Look for detail on how many 2027 hikes officials expect." },
        { when: "Fri Jan 1", what: "<b>U.S. markets closed for New Year's Day.</b> The chip export bill still awaits the president's signature." },
        { when: "Wed Jan 27", what: "<b>FOMC decision.</b> Futures put the odds of a quarter-point hike near 83% at last count." }
    ],

    reading_links: [
        {
            title: "Industrial Construction Rebounds as Starts Near a Record 400M SF",
            url: "https://www.credaily.com/newsletters/national/issue/industrial-construction-rebounds-as-starts-near-a-record-400m-sf/",
            source: "CRE Daily",
            description: "Yardi and Colliers data on the pipeline, vacancy and the thin rent premium on new leases."
        },
        {
            title: "Houston and DFW Industrial Supply Stays Tight at 1.4 Years Despite Record Building",
            url: "https://www.credaily.com/newsletters/texas/issue/houston-and-dfw-industrial-supply-stays-tight-at-1-4-years-despite-record-building/",
            source: "CRE Daily",
            description: "CoStar data show DFW absorbed a record 48.9M SF over the past year. Mid-sized buildings lag big boxes badly."
        },
        {
            title: "Dallas-Fort Worth Industrial Market Report, Q3 2026",
            url: "https://www.matthews.com/insights/dallas-fort-worth-industrial-market-report-q3-2026",
            source: "Matthews",
            description: "Vacancy fell to 7.8% and absorption nearly tripled from a year earlier. Cap rates have risen two quarters in a row to 6.03%."
        }
    ],

    rates: {
        "30-Day Avg SOFR":    { current: "4.057%", one_mo_ago: "3.925%", one_yr_ago: "3.865%" },
        "10-Year Treasury":   { current: "5.020%", one_mo_ago: "4.920%", one_yr_ago: "4.170%" },
        "Eff. Federal Funds": { current: "4.140%", one_mo_ago: "3.880%", one_yr_ago: "3.640%" },
        "Prime Rate":         { current: "7.250%", one_mo_ago: "7.000%", one_yr_ago: "6.750%" }
    },

    // Fixed ticker set — see STOCK_TABLE in validate-data.js. Live Finnhub
    // data overwrites these on page load; keep them reasonably current.
    stocks: {
        "Indices": [
            { company: "S&P 500",              ticker: "SPX",  price: 7378.44, day_pct:  0.82, ytd_pct:  7.8,  high_52w: 7820.00,  vs_high: -5.7, low_52w: 5101.63,  vs_low: 44.6 },
            { company: "Dow Jones Industrial", ticker: "DJI",  price: 50106.46, day_pct:  0.65, ytd_pct:  4.2,  high_52w: 54300.00, vs_high: -7.7, low_52w: 37830.66, vs_low: 32.5 },
            { company: "Nasdaq Composite",     ticker: "COMP", price: 25028.96, day_pct:  1.14, ytd_pct:  7.7,  high_52w: 27693.00, vs_high: -9.6, low_52w: 15685.33, vs_low: 59.6 }
        ],
        "Industrial REITs": [
            { company: "Prologis",             ticker: "PLD",  price: 131.20, day_pct:  0.20, ytd_pct:   1.8, high_52w: 151.00, vs_high: -13.1, low_52w: 103.02, vs_low: 27.4 },
            { company: "Rexford Industrial",   ticker: "REXR", price: 35.30,  day_pct:  0.43, ytd_pct:  -7.6, high_52w: 44.38,  vs_high: -20.5, low_52w: 29.68,  vs_low: 18.9 },
            { company: "EastGroup Properties", ticker: "EGP",  price: 199.80, day_pct:  0.31, ytd_pct:  11.1, high_52w: 210.10, vs_high:  -4.9, low_52w: 143.20, vs_low: 39.5 },
            { company: "First Industrial",     ticker: "FR",   price: 62.50,  day_pct:  0.26, ytd_pct:   9.7, high_52w: 64.50,  vs_high:  -3.1, low_52w: 42.80,  vs_low: 46.0 },
            { company: "Plymouth Industrial",  ticker: "PLYM", price: 20.55,  day_pct:  0.25, ytd_pct:  -6.1, high_52w: 24.50,  vs_high: -16.1, low_52w: 18.20,  vs_low: 12.9 },
            { company: "Terreno Realty",       ticker: "TRNO", price: 68.80,  day_pct:  0.22, ytd_pct:   9.5, high_52w: 71.30,  vs_high:  -3.5, low_52w: 48.10,  vs_low: 43.0 },
            { company: "Stag Industrial",      ticker: "STAG", price: 36.90,  day_pct:  0.22, ytd_pct:  -0.5, high_52w: 40.10,  vs_high:  -8.0, low_52w: 31.20,  vs_low: 18.3 },
            { company: "Americold Realty",     ticker: "COLD", price: 21.20,  day_pct:  0.24, ytd_pct: -12.9, high_52w: 28.50,  vs_high: -25.6, low_52w: 19.80,  vs_low:  7.1 },
            { company: "LXP Industrial",       ticker: "LXP",  price: 7.98,   day_pct:  0.26, ytd_pct: -13.7, high_52w: 10.50,  vs_high: -24.0, low_52w: 7.20,   vs_low: 10.8 }
        ],
        "Hospitality REITs": [
            { company: "Host Hotels & Resorts",   ticker: "HST",  price: 22.40,  day_pct:  0.22, ytd_pct:  15.0, high_52w: 23.70,  vs_high:  -5.5, low_52w: 14.46, vs_low: 55.0 },
            { company: "Apple Hospitality REIT",  ticker: "APLE", price: 10.65,  day_pct:  0.19, ytd_pct: -19.3, high_52w: 14.80,  vs_high: -28.0, low_52w: 10.40, vs_low:  2.4 },
            { company: "Park Hotels & Resorts",   ticker: "PK",   price: 9.70,   day_pct:  0.21, ytd_pct: -21.3, high_52w: 14.10,  vs_high: -31.2, low_52w: 9.60,  vs_low:  1.0 },
            { company: "Pebblebrook Hotel",       ticker: "PEB",  price: 9.55,   day_pct:  0.21, ytd_pct: -25.6, high_52w: 14.50,  vs_high: -34.1, low_52w: 7.41,  vs_low: 28.9 },
            { company: "Sunstone Hotel",          ticker: "SHO",  price: 8.35,   day_pct:  0.18, ytd_pct: -16.1, high_52w: 12.27,  vs_high: -32.0, low_52w: 7.45,  vs_low: 12.1 },
            { company: "RLJ Lodging Trust",       ticker: "RLJ",  price: 6.35,   day_pct:  0.16, ytd_pct: -24.2, high_52w: 9.80,   vs_high: -35.2, low_52w: 6.16,  vs_low:  3.1 },
            { company: "DiamondRock Hospitality", ticker: "DRH",  price: 7.02,   day_pct:  0.14, ytd_pct: -28.8, high_52w: 10.67,  vs_high: -34.2, low_52w: 6.16,  vs_low: 13.9 },
            { company: "Summit Hotel Properties", ticker: "INN",  price: 4.95,   day_pct:  0.10, ytd_pct: -18.9, high_52w: 6.00,   vs_high: -17.5, low_52w: 3.57,  vs_low: 38.7 },
            { company: "Ryman Hospitality",       ticker: "RHP",  price: 105.30, day_pct:  0.24, ytd_pct:   2.4, high_52w: 118.00, vs_high: -10.8, low_52w: 80.20, vs_low: 31.3 }
        ],
        "Lenders": [
            { company: "Blackstone",                  ticker: "BX",   price: 116.53, day_pct: 6.0, ytd_pct: -16.8, high_52w: 190.09, vs_high: -38.7, low_52w: 101.73, vs_low: 14.5 },
            { company: "Fifth Third Bancorp",         ticker: "FITB", price: 52.80,  day_pct:  1.37, ytd_pct:  12.1, high_52w: 59.80,  vs_high: -11.7, low_52w: 31.20,  vs_low: 69.2 },
            { company: "Huntington Bancshares",       ticker: "HBAN", price: 16.10,  day_pct:  0.87, ytd_pct:  -4.2, high_52w: 19.50,  vs_high: -17.4, low_52w: 11.91,  vs_low: 35.2 },
            { company: "BancFirst",                   ticker: "BANF", price: 114.20, day_pct:  0.27, ytd_pct:  -2.9, high_52w: 138.77, vs_high: -17.7, low_52w: 97.02,  vs_low: 17.7 },
            { company: "First Busey",                 ticker: "BUSE", price: 27.80,  day_pct:  0.18, ytd_pct:   3.8, high_52w: 28.60,  vs_high:  -2.8, low_52w: 18.40,  vs_low: 51.1 },
            { company: "Simmons First National",      ticker: "SFNC", price: 22.26, day_pct: 0.09, ytd_pct:   0.0, high_52w: 26.00,  vs_high: -14.4, low_52w: 17.00,  vs_low: 30.9 },
            { company: "Pinnacle Financial Partners", ticker: "PNFP", price: 93.90,  day_pct:  0.00, ytd_pct:   0.0, high_52w: 130.00, vs_high: -27.8, low_52w: 85.00,  vs_low: 10.5 },
            { company: "The Hartford",                ticker: "HIG",  price: 146.20, day_pct:  0.28, ytd_pct:  14.7, high_52w: 146.20, vs_high:   0.0, low_52w: 119.61, vs_low: 22.2 }
        ],
        "Industry-related companies": [
            { company: "Amazon",                   ticker: "AMZN",  price: 250.00, day_pct: -2.19, ytd_pct:   5.8, high_52w: 273.07, vs_high: -10.0, low_52w: 165.29, vs_low:  48.7 },
            { company: "United Parcel Service",    ticker: "UPS",   price: 98.20,  day_pct:  0.10, ytd_pct: -11.3, high_52w: 122.41, vs_high: -19.8, low_52w: 82.00,  vs_low:  19.8 },
            { company: "FedEx Corporation",        ticker: "FDX",   price: 318.40, day_pct:  0.15, ytd_pct: -14.4, high_52w: 404.03, vs_high: -21.2, low_52w: 194.30, vs_low:  63.9 },
            { company: "Target Corporation",       ticker: "TGT",   price: 162.50, day_pct:  0.19, ytd_pct:  54.9, high_52w: 162.50, vs_high:   0.0, low_52w: 83.44,  vs_low:  94.8 },
            { company: "GXO Logistics",            ticker: "GXO",   price: 50.60,  day_pct:  0.20, ytd_pct:   1.6, high_52w: 66.85,  vs_high: -24.3, low_52w: 30.46,  vs_low:  66.1 },
            { company: "Marriott International",   ticker: "MAR",   price: 398.30, day_pct:  0.23, ytd_pct:  24.5, high_52w: 398.30, vs_high:   0.0, low_52w: 205.40, vs_low:  93.9 },
            { company: "Hilton Worldwide",         ticker: "HLT",   price: 326.80, day_pct:  0.20, ytd_pct:   3.6, high_52w: 340.00, vs_high:  -3.9, low_52w: 201.15, vs_low:  62.5 },
            { company: "American Airlines",        ticker: "AAL",   price: 16.30,  day_pct:  2.10, ytd_pct:  23.9, high_52w: 16.90,  vs_high:  -3.6, low_52w: 8.92,   vs_low:  82.7 },
            { company: "Southwest Airlines",       ticker: "LUV",   price: 45.80,  day_pct:  3.80, ytd_pct:  15.6, high_52w: 55.11,  vs_high: -16.9, low_52w: 23.82,  vs_low:  92.3 },
            { company: "Las Vegas Sands",          ticker: "LVS",   price: 50.90,  day_pct:  0.20, ytd_pct:  -8.2, high_52w: 70.45,  vs_high: -27.7, low_52w: 30.18,  vs_low:  68.7 },
            { company: "TSMC",                     ticker: "TSM",   price: 378.40, day_pct: -0.95, ytd_pct:   6.5, high_52w: 421.97, vs_high: -10.4, low_52w: 190.03, vs_low:  99.2 },
            { company: "Delta Air Lines",          ticker: "DAL",   price: 91.80,  day_pct: -0.65, ytd_pct:  34.0, high_52w: 92.10,  vs_high:  -0.3, low_52w: 36.56,  vs_low: 151.1 },
            { company: "Ferguson Enterprises",     ticker: "FERG",  price: 238.20, day_pct:  0.21, ytd_pct:   1.4, high_52w: 271.64, vs_high: -12.3, low_52w: 146.00, vs_low:  63.2 },
            { company: "International Paper",      ticker: "IP",    price: 32.40,  day_pct: -1.22, ytd_pct: -36.1, high_52w: 56.13,  vs_high: -42.3, low_52w: 29.45,  vs_low:  10.0 },
            { company: "Tandy Leather Factory",    ticker: "TLF",   price: 4.55,   day_pct:  0.00, ytd_pct:  -7.2, high_52w: 6.10,   vs_high: -25.4, low_52w: 4.10,   vs_low:  10.9 },
            { company: "Griffon (Clopay)",         ticker: "GFF",   price: 92.66,  day_pct:  0.00, ytd_pct:   0.0, high_52w: 100.00, vs_high:  -7.3, low_52w: 60.00,  vs_low:  54.4 },
            { company: "Live Nation (C3 Presents)", ticker: "LYV",  price: 170.80, day_pct:  0.00, ytd_pct:   0.0, high_52w: 180.00, vs_high:  -5.1, low_52w: 120.00, vs_low:  42.3 },
            { company: "Kuehne + Nagel (ADR)",     ticker: "KHNGY", price: 56.01,  day_pct:  0.00, ytd_pct:   0.0, high_52w: 62.00,  vs_high:  -9.7, low_52w: 44.00,  vs_low:  27.3 },
            { company: "Dai Nippon Printing (ADR)", ticker: "DNPLY", price: 8.74,  day_pct:  0.00, ytd_pct:   0.0, high_52w: 10.00,  vs_high: -12.6, low_52w: 6.50,   vs_low:  34.5 }
        ]
    }
};
