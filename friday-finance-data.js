// Friday Finance — Week of December 4, 2026
// Rewritten each Friday by the auto-update. Schema and limits are enforced
// by validate-data.js — run `node validate-data.js` before committing.

const FRIDAY_FINANCE = {
    date: "December 4, 2026",
    date_short: "12.4.26",

    quote: {
        text: "Don't look for the needle in the haystack. Just buy the haystack!",
        author: "Jack Bogle"
    },

    // 10-12 symbols. Always SPX, DJIA, IXIC. Live Finnhub data overwrites on page load.
    ticker_bar: [
        { symbol: "SPX",   price: "7,406",   change_pct:  0.06 },
        { symbol: "DJIA",  price: "51,157",  change_pct: -0.20 },
        { symbol: "IXIC",  price: "24,773",  change_pct:  0.34 },
        { symbol: "CRM",   price: "—",       change_pct:  0.00 },
        { symbol: "TSLA",  price: "—",       change_pct:  0.00 },
        { symbol: "IP",    price: "—",       change_pct:  0.00 },
        { symbol: "GFF",   price: "—",       change_pct:  0.00 },
        { symbol: "TGT",   price: "—",       change_pct:  0.00 },
        { symbol: "BX",    price: "—",       change_pct:  0.00 },
        { symbol: "FITB",  price: "—",       change_pct:  0.00 },
        { symbol: "PLD",   price: "—",       change_pct:  0.00 }
    ],

    stories: [
        {
            headline: "Stocks climb about 3% in a week as the Nasdaq leads a rebound",
            body: "Wall Street extended its recovery this week, led by technology. The S&P 500 closed Thursday at <b>7,405.98</b>, up from 7,182.78 a week earlier. The Nasdaq Composite ended at <b>24,773.02</b> and the Dow at 51,156.87. Technology and industrials led the gains, and the VIX volatility index fell to <b>18.46</b> from 23.81 on November 27. Breadth was thin, though, with advancing stocks taking under half of Thursday's volume. The November jobs report lands this morning at 8:30 a.m. ET.",
            jsc_angle: "Calmer markets help lenders and buyers commit to new deals. Industrials leading the rally is a modest positive for our sector.",
            source: { name: "Dean FI", title: "Market Pulse, December 3, 2026", url: "https://deanfi.com/insights/marketpulse/2026-12-03/" },
            date: "2026-12-03"
        },
        {
            headline: "Treasury yields jump above 5% as markets price a December Fed hike",
            body: "The 10-year Treasury yield rose to <b>5.06%</b> this week from 4.85% on November 26. The 2-year yield climbed to <b>4.84%</b>, which shows how firmly traders expect the Fed to raise rates at its <b>December 8-9</b> meeting. The Fed held at 3.75% to 4.00% in October with two dissents in favor of a hike. A Reuters headline says the Fed will raise rates this month and again early next year. October inflation ran 4.08% for headline CPI and 2.87% for core.",
            jsc_angle: "A hike lifts SOFR and the cost of floating-rate construction debt. A 10-year above 5% also raises the bar for permanent financing.",
            source: { name: "Dean FI", title: "Market Pulse, December 3, 2026", url: "https://deanfi.com/insights/marketpulse/2026-12-03/" },
            date: "2026-12-03"
        },
        {
            headline: "Indiana bank with $5.9 billion in assets fails on apartment loans",
            body: "Regulators closed United Fidelity Bank on November 27. It was the seventh U.S. bank failure of 2026 and the largest since April 2024. About <b>89%</b> of its loans were backed by apartment properties, and noncurrent loans jumped from $16.7 million in June to <b>$2.16 billion</b> in September. First Citizens will take over substantially all assets and $4.5 billion in deposits. The FDIC estimates the failure will cost its fund <b>$1.83 billion</b>. Separate CRED iQ data shows bank apartment-loan delinquencies hit a 13-year high of 1.74% in the third quarter, with banks of $1 billion to $10 billion in assets hit hardest.",
            jsc_angle: "Regional banks with concentrated books may tighten credit for all borrowers. Lenders will likely look harder at every file.",
            source: { name: "CRE Daily", title: "United Fidelity Fails on Soured Apartment Loans, the Biggest Bank Collapse Since 2024", url: "https://www.credaily.com/newsletters/national/issue/united-fidelity-fails-on-soured-apartment-loans-the-biggest-bank-collapse-since-2024/" },
            date: "2026-12-01"
        },
        {
            headline: "Oil swings on Gulf tanker attacks as U.S. reserve hits a 1982 low",
            body: "Oil jumped nearly <b>5%</b> Tuesday on Middle East supply disruptions, then settled <b>$2</b> lower Thursday as traders weighed rising supply. Reports cite a projectile strike on an LNG tanker in the Strait of Hormuz and a tanker hit by a sea mine. President Trump said the U.S. is not seeking an agreement with Iran. Oil still posted its first monthly loss since June in November. U.S. strategic petroleum reserve stocks fell to their lowest level since 1982.",
            jsc_angle: "Fuel costs hit freight and logistics tenants first and then hotel travel demand. Our tenants in transportation and distribution feel it most.",
            source: { name: "Dean FI", title: "Market Pulse, December 3, 2026", url: "https://deanfi.com/insights/marketpulse/2026-12-03/" },
            date: "2026-12-03"
        },
        {
            headline: "DFW industrial supply stays tight at 1.4 years despite record building",
            body: "Newer logistics buildings in Houston and Dallas-Fort Worth would take about <b>1.4 years</b> of demand to fill, per CoStar. That is among the tightest readings of 54 major markets. DFW absorbed a record <b>48.9 million square feet</b> over the past year after adding more than 270 million since 2020. Mid-sized buildings of 100,000 to 200,000 square feet lag, with about two years of supply in DFW. Nationally, industrial vacancy slipped to 7.2% in the third quarter as absorption of 83 million square feet beat 71 million of deliveries.",
            jsc_angle: "Tight big-box supply and a mid-size glut mean product type and size matter more than the market name.",
            source: { name: "CRE Daily", title: "Houston and DFW Industrial Supply Stays Tight at 1.4 Years Despite Record Building", url: "https://www.credaily.com/newsletters/texas/issue/houston-and-dfw-industrial-supply-stays-tight-at-1-4-years-despite-record-building/" },
            date: "2026-12-02"
        },
        {
            headline: "Congress passes a permitting overhaul that speeds approvals for builders",
            body: "The House passed the Bipartisan American Affordability and Jobs Act <b>249 to 176</b> on Tuesday after the Senate approved it <b>62 to 33</b>. President Trump is expected to sign it. The bill sets a 150-day deadline for legal challenges to federally approved projects and narrows federal environmental reviews. It also requires large data center operators to cover the extra electricity costs they create. Environmental groups oppose the changes, and the benefits depend on how fast agencies and courts honor the new deadlines.",
            jsc_angle: "Less entitlement risk for energy and data center projects supports the demand that feeds Texas industrial parks.",
            source: { name: "CRE Daily", title: "Congress Passes a Permitting Overhaul That Reshapes How America Builds", url: "https://www.credaily.com/newsletters/national/issue/congress-passes-a-permitting-overhaul-that-reshapes-how-america-builds/" },
            date: "2026-12-03"
        }
    ],

    watch_next_week: [
        { when: "Mon Dec 7", what: "<b>International Paper completes its EMEA spin-off.</b> DS Smith plc is expected to begin trading as a separate company." },
        { when: "Tue Dec 8", what: "<b>FOMC meeting begins.</b> The decision comes December 9, and markets expect a quarter-point hike." },
        { when: "Wed Dec 9", what: "<b>Fed decision and press conference.</b> Broadcom and Adobe also report earnings." },
        { when: "Thu Dec 10", what: "<b>November CPI</b> at 8:30 a.m. ET, one day after the Fed decision. Costco also reports." }
    ],

    reading_links: [
        {
            title: "Bank Multifamily Loan Delinquencies Hit 13-Year High",
            url: "https://www.credaily.com/newsletters/national/issue/bank-multifamily-loan-delinquencies-hit-13-year-high/",
            source: "CRE Daily",
            description: "CRED iQ data shows $11.7 billion of bank-held apartment loans are delinquent. Midwest banks and mid-sized lenders drive the increase."
        },
        {
            title: "Houston and DFW Industrial Supply Stays Tight at 1.4 Years Despite Record Building",
            url: "https://www.credaily.com/newsletters/texas/issue/houston-and-dfw-industrial-supply-stays-tight-at-1-4-years-despite-record-building/",
            source: "CRE Daily",
            description: "Why big-box space is nearly full while mid-sized buildings lag. Also covers Texas deals and troubled loans headed to December auctions."
        },
        {
            title: "Congress Passes a Permitting Overhaul That Reshapes How America Builds",
            url: "https://www.credaily.com/newsletters/national/issue/congress-passes-a-permitting-overhaul-that-reshapes-how-america-builds/",
            source: "CRE Daily",
            description: "What the new law changes for legal challenges, environmental reviews and data center power costs."
        }
    ],

    rates: {
        "30-Day Avg SOFR":    { current: "3.937%", one_mo_ago: "3.908%", one_yr_ago: "3.993%" },
        "10-Year Treasury":   { current: "5.070%", one_mo_ago: "4.910%", one_yr_ago: "4.090%" },
        "Eff. Federal Funds": { current: "3.890%", one_mo_ago: "3.880%", one_yr_ago: "3.890%" },
        "Prime Rate":         { current: "7.000%", one_mo_ago: "7.000%", one_yr_ago: "7.000%" }
    },

    // Fixed ticker set — see STOCK_TABLE in validate-data.js. Live Finnhub
    // data overwrites these on page load; keep them reasonably current.
    stocks: {
        "Indices": [
            { company: "S&P 500",              ticker: "SPX",  price: 7405.98, day_pct:  0.06, ytd_pct:  2.5,  high_52w: 7820.00,  vs_high: -5.3, low_52w: 5101.63,  vs_low: 45.2 },
            { company: "Dow Jones Industrial", ticker: "DJI",  price: 51156.87, day_pct: -0.20, ytd_pct: -0.4,  high_52w: 54300.00, vs_high: -5.8, low_52w: 37830.66, vs_low: 35.2 },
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
