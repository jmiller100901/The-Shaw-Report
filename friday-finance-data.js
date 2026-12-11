// Friday Finance — Week of December 11, 2026
// Rewritten each Friday by the auto-update. Schema and limits are enforced
// by validate-data.js — run `node validate-data.js` before committing.

const FRIDAY_FINANCE = {
    date: "December 11, 2026",
    date_short: "12.11.26",

    quote: {
        text: "The big money is not in the buying and selling, but in the waiting.",
        author: "Charlie Munger"
    },

    // 10-12 symbols. Always SPX, DJIA, IXIC. Live Finnhub data overwrites on page load.
    ticker_bar: [
        { symbol: "SPX",   price: "7,047",   change_pct: -2.90 },
        { symbol: "DJIA",  price: "49,149",  change_pct: -3.10 },
        { symbol: "IXIC",  price: "—",       change_pct: -3.00 },
        { symbol: "NVDA",  price: "—",       change_pct: -6.00 },
        { symbol: "AVGO",  price: "—",       change_pct:  0.00 },
        { symbol: "IP",    price: "—",       change_pct:  0.00 },
        { symbol: "GFF",   price: "—",       change_pct:  0.00 },
        { symbol: "TGT",   price: "—",       change_pct:  0.00 },
        { symbol: "BX",    price: "—",       change_pct:  0.00 },
        { symbol: "FITB",  price: "—",       change_pct:  0.00 },
        { symbol: "PLD",   price: "—",       change_pct:  0.00 }
    ],

    stories: [
        {
            headline: "Fed raises rates a quarter point and signals more hikes in 2027",
            body: "The Federal Reserve lifted its target range by 0.25 point to <b>4% to 4.25%</b> on Wednesday. The vote was <b>12 to 0</b>, with no dissents. It was the second hike in three months. The statement said inflation \"remains elevated\" and described growth as strong. Chair Kevin Warsh called inflation too high, and projections point to at least <b>two more hikes</b> in 2027. The Fed also raised the rate it pays on reserves to 4.15%.",
            jsc_angle: "Floating-rate construction debt reprices higher with every hike. Plan for SOFR to keep climbing through 2027.",
            source: { name: "Federal Reserve", title: "Federal Reserve issues FOMC statement, December 9, 2026", url: "https://federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm" },
            date: "2026-12-09"
        },
        {
            headline: "Dow plunges 1,587 points the day after the Fed hike",
            body: "Stocks sold off hard Thursday. The Dow fell <b>1,587 points, or 3.1%</b>, to 49,149. The S&P 500 dropped <b>2.9%</b> and the Nasdaq about 3%. November CPI showed inflation steady at <b>3.7%</b> from a year earlier. Prices fell 0.1% on the month because gasoline dropped 8.6%. Airfares are up nearly 30% from a year ago. Chip stocks led the slide, and Nvidia closed down nearly 6% on doubts about AI spending.",
            jsc_angle: "A volatile tape can delay capital-markets deals and refinancings. Lenders also tend to widen spreads when equities fall this fast.",
            source: { name: "ABC News", title: "Inflation stays elevated in November, Dow plunges 1,500 points", url: "https://abcnews.com/Business/inflation-report-land-day-after-fed-hikes-rates/story?id=138783443" },
            date: "2026-12-10"
        },
        {
            headline: "Payrolls unexpectedly shrink by 6,000 as the unemployment rate dips to 4.0%",
            body: "Employers cut <b>6,000 jobs</b> in November against a forecast gain of 86,000. Revisions took another <b>78,000</b> off September and October. The unemployment rate slipped to <b>4.0%</b> from 4.1% because the labor force shrank by 178,000. Average hourly earnings rose 0.2% on the month and 3.0% from a year ago. Transportation and warehousing lost 13,000 jobs, including 22,000 couriers and messengers. Manufacturing added 13,000.",
            jsc_angle: "Soft warehouse and courier hiring is a caution flag for logistics tenants. Manufacturing gains are a small positive for our industrial parks.",
            source: { name: "StockAnalysis", title: "US economy unexpectedly loses 6,000 jobs in November", url: "https://stockanalysis.com/news/us-jobs-report-november-2026/" },
            date: "2026-12-04"
        },
        {
            headline: "International Paper completes the DS Smith spin-off and keeps a 19.9% stake",
            body: "International Paper finished spinning off its EMEA packaging business as <b>DS Smith plc</b> on December 7. The move unwinds a deal that closed in January 2025 and was valued at more than $7 billion. IP keeps about <b>19.9%</b> of the new company and plans to sell it within 12 to 18 months. DS Smith took on €1.9 billion of debt, and IP says it has no liability for it. IP expects to exit with about <b>$7.5 billion</b> of debt and will delist from London on December 22. CEO Andy Silvernail called 2027 a \"slog\" for demand.",
            jsc_angle: "A tenant at Centerpoint is now a North America-focused company with a leaner structure. The CEO's cautious outlook is worth noting.",
            source: { name: "Packaging Dive", title: "International Paper finalizes separation from DS Smith", url: "https://www.packagingdive.com/news/international-paper-finalizes-separation-from-ds-smith/875713/" },
            date: "2026-12-07"
        },
        {
            headline: "Texas industrial oversupply tops 113 million square feet as rents slip",
            body: "Texas has more than <b>113 million square feet</b> of industrial oversupply built since 2020, according to the Texas Real Estate Research Center. Austin and San Antonio hold outsized shares. Warehouse vacancy is near <b>10%</b> and warehouse rent growth is just 0.8%, the weakest of any industrial type. Austin and Houston both posted year-over-year rent declines in 2026. Flex space is the bright spot, with rents up 1.2% statewide. Investors still pay for big, leased boxes, as a 1.2 million square foot Conroe distribution center sold for $146.9 million.",
            jsc_angle: "Leasing speed and product type matter more than market name. Well-located, well-leased space still draws buyers.",
            source: { name: "CRE Daily", title: "Texas Industrial Oversupply Tops 113M SF as Rents Start to Slip", url: "https://www.credaily.com/newsletters/texas/issue/texas-industrial-oversupply-tops-113m-sf-as-rents-start-to-slip/" },
            date: "2026-12-09"
        },
        {
            headline: "JLL expects rate tightening to end in 2027 and premium space to stay scarce",
            body: "JLL's 2027 outlook says long-term government bond yields, not the Fed's policy rate, drive property pricing. It expects the tightening cycle to end in 2027, with most repricing done by midyear. Capital is plentiful, and price and lender caution are the main brakes on deals. Materials, financing and labor all cost more, so new building works only where rents can rise enough to cover costs. JLL says the best-located, most efficient buildings should command the gains. The 10-year Treasury yield stood at <b>5.02%</b> on December 8.",
            jsc_angle: "Higher construction costs and scarce premium space favor well-located projects with strong tenants.",
            source: { name: "CRE Daily", title: "JLL's 2027 Outlook Sees Costlier Capital and a Scarcer Supply of Premium Space", url: "https://www.credaily.com/newsletters/national/issue/jlls-2027-outlook-sees-costlier-capital-and-a-scarcer-supply-of-premium-space/" },
            date: "2026-12-09"
        }
    ],

    watch_next_week: [
        { when: "Mon Dec 14", what: "<b>Markets reopen after Thursday's 3% selloff.</b> Watch whether chipmakers and AI names stabilize." },
        { when: "Thu Dec 17", what: "<b>General Mills reports</b> in a pre-holiday earnings week that also brings Micron. Both give a read on consumer and chip demand." },
        { when: "Tue Dec 22", what: "<b>International Paper delists from London.</b> The company stays on the NYSE and keeps a 19.9% stake in DS Smith." }
    ],

    reading_links: [
        {
            title: "AI Could Erase 26.5M SF of Houston and Dallas-Fort Worth Office Demand by 2030",
            url: "https://www.credaily.com/newsletters/texas/issue/ai-could-erase-26-5m-sf-of-houston-and-dallas-fort-worth-office-demand-by-2030/",
            source: "CRE Daily",
            description: "A Newmark model puts Houston and DFW among the hardest hit of 50 markets. It assumes only about a quarter of potential automation is adopted within five years."
        },
        {
            title: "Apartment Construction Starts Fall to Their Lowest Level Since 2012",
            url: "https://www.credaily.com/newsletters/national/issue/apartment-construction-starts-fall-to-their-lowest-level-since-2012/",
            source: "CRE Daily",
            description: "About 76,000 units started in the third quarter, down 63% from the 2022 peak. Texas metros are down about 42% over the past year."
        },
        {
            title: "JLL's 2027 Outlook Sees Costlier Capital and a Scarcer Supply of Premium Space",
            url: "https://www.credaily.com/newsletters/national/issue/jlls-2027-outlook-sees-costlier-capital-and-a-scarcer-supply-of-premium-space/",
            source: "CRE Daily",
            description: "Why bond yields matter more than the Fed, and where JLL sees pricing power in 2027."
        }
    ],

    rates: {
        "30-Day Avg SOFR":    { current: "3.937%", one_mo_ago: "3.915%", one_yr_ago: "3.986%" },
        "10-Year Treasury":   { current: "4.920%", one_mo_ago: "4.880%", one_yr_ago: "4.180%" },
        "Eff. Federal Funds": { current: "3.890%", one_mo_ago: "3.880%", one_yr_ago: "3.890%" },
        "Prime Rate":         { current: "7.000%", one_mo_ago: "7.000%", one_yr_ago: "7.000%" }
    },

    // Fixed ticker set — see STOCK_TABLE in validate-data.js. Live Finnhub
    // data overwrites these on page load; keep them reasonably current.
    stocks: {
        "Indices": [
            { company: "S&P 500",              ticker: "SPX",  price: 7047.00, day_pct: -2.90, ytd_pct:  2.9,  high_52w: 7820.00,  vs_high: -9.9, low_52w: 5101.63,  vs_low: 38.1 },
            { company: "Dow Jones Industrial", ticker: "DJI",  price: 49149.00, day_pct: -3.10, ytd_pct:  2.3,  high_52w: 54300.00, vs_high: -9.5, low_52w: 37830.66, vs_low: 29.9 },
            { company: "Nasdaq Composite",     ticker: "COMP", price: 24773.02, day_pct:  0.34, ytd_pct:  0.3,  high_52w: 27693.00, vs_high: -10.5, low_52w: 15685.33, vs_low: 57.9 }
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
            { company: "American Airlines",        ticker: "AAL",   price: 16.30,  day_pct: -1.20, ytd_pct:  23.9, high_52w: 16.90,  vs_high:  -3.6, low_52w: 8.92,   vs_low:  82.7 },
            { company: "Southwest Airlines",       ticker: "LUV",   price: 45.80,  day_pct: -1.07, ytd_pct:  15.6, high_52w: 55.11,  vs_high: -16.9, low_52w: 23.82,  vs_low:  92.3 },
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
