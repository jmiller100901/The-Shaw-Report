// Friday Finance — Week of December 18, 2026
// Rewritten each Friday by the auto-update. Schema and limits are enforced
// by validate-data.js — run `node validate-data.js` before committing.

const FRIDAY_FINANCE = {
    date: "December 18, 2026",
    date_short: "12.18.26",

    quote: {
        text: "Know what you own, and know why you own it.",
        author: "Peter Lynch"
    },

    // 10-12 symbols. Always SPX, DJIA, IXIC. Live Finnhub data overwrites on page load.
    ticker_bar: [
        { symbol: "SPX",   price: "7,197",   change_pct:  3.19 },
        { symbol: "DJIA",  price: "48,974",  change_pct:  2.21 },
        { symbol: "IXIC",  price: "24,420",  change_pct:  4.14 },
        { symbol: "NVDA",  price: "—",       change_pct: 11.75 },
        { symbol: "AMD",   price: "—",       change_pct: 11.60 },
        { symbol: "ARM",   price: "—",       change_pct: 12.77 },
        { symbol: "IP",    price: "—",       change_pct:  0.00 },
        { symbol: "GFF",   price: "—",       change_pct:  0.00 },
        { symbol: "TGT",   price: "—",       change_pct:  0.00 },
        { symbol: "BX",    price: "—",       change_pct:  0.00 },
        { symbol: "FITB",  price: "—",       change_pct:  0.00 },
        { symbol: "PLD",   price: "—",       change_pct:  0.00 }
    ],

    stories: [
        {
            headline: "Nvidia surges 12% as Nasdaq jumps 4% and the Dow turns positive for 2026",
            body: "Stocks rallied hard on Thursday, led by chipmakers. The Nasdaq Composite rose about <b>4%</b>, the S&P 500 gained more than 3% and the Dow climbed roughly 2%, or over 1,000 points. All 11 S&P sectors finished higher. Nvidia closed up nearly <b>12%</b> after hitting its lowest level since May 2025 earlier in the week. Reports that Anthropic is in talks to buy about $17 billion of Nvidia hardware helped the bounce. Commerce Secretary Howard Lutnick also spent more than three hours before the Senate Banking Committee on alleged chip smuggling into China. Micron reported results after the close.",
            jsc_angle: "A single-day rebound does not repair a month of losses, so lenders may stay cautious on new deals. Calmer markets would help capital-markets timing.",
            source: { name: "Yahoo Finance", title: "Stock market today: Nasdaq soars 4%, Dow and S&P 500 jump as Nvidia leads tech rally", url: "https://finance.yahoo.com/markets/live/stock-market-today-thursday-december-17-dow-sp-500-nasdaq-lutnick-hearing-micron-earnings-on-deck-091548221.html" },
            date: "2026-12-17"
        },
        {
            headline: "Stocks sink as hot core producer prices raise odds of a January Fed hike",
            body: "The Dow fell <b>786 points, or 1.62%</b>, to 47,713 on Tuesday. The S&P 500 lost 1.3% and the Nasdaq 0.87%. Producer prices rose <b>5.7%</b> from a year earlier in November, after 6.3% in October. Core producer prices rose 0.4% on the month, double what forecasters expected. New York Fed President John Williams said higher borrowing costs will likely be needed next year. Futures put the odds of a hike at the January meeting at <b>82.7%</b>, up from about 67% a week earlier. Oil settled near a four-month low, and energy was the worst S&P sector.",
            jsc_angle: "Another hike would push SOFR and prime higher again. Floating-rate construction loans should be modeled with a January increase.",
            source: { name: "AP via News Tribune", title: "Oracle jumps but US stocks close down as energy", url: "https://www.newstribune.com/news/2026/dec/16/oracle-jumps-but-us-stocks-close-down-as-energy/" },
            date: "2026-12-15"
        },
        {
            headline: "ECB hikes to 2.75% for the third time this year and lifts inflation forecasts",
            body: "The European Central Bank raised its deposit rate by 0.25 point to <b>2.75%</b> on Thursday. That is the highest level since early 2025. The bank now sees inflation at <b>3.1%</b> in 2027, up from 2.5% in its September forecast. It does not see the 2% target until 2029. Growth is forecast at 1.1% this year and 1.4% a year from 2027. Markets scaled back bets on more tightening in 2027, citing weaker growth and high public debt. Pablo Hernández de Cos is expected to succeed Christine Lagarde next year.",
            jsc_angle: "Global central banks are tightening together, which limits any relief from falling long-term yields. Expect higher financing costs to persist.",
            source: { name: "Trading Economics", title: "ECB Raises Rates as Expected as Inflation Risks Mount", url: "https://tradingeconomics.com/euro-area/interest-rate/news/582770" },
            date: "2026-12-17"
        },
        {
            headline: "Lennar profit falls 97% as the CEO says the housing market keeps deteriorating",
            body: "Lennar reported fiscal fourth-quarter net earnings of <b>$14 million</b>, down 97% from $490 million a year earlier. Adjusted earnings were $0.79 a share against expectations near $1.43. Revenue fell 18% to <b>$7.65 billion</b> and new orders dropped 20%. Gross margin on home sales was 12.2%, including $163 million in community write-downs. The builder will give very limited guidance for 2027 and expects about 70,000 deliveries, down from 77,670. Shares fell about 8% after hours.",
            jsc_angle: "Weak housing shows how high rates and costs squeeze construction economics. It is a caution flag for any floating-rate builder.",
            source: { name: "StockAnalysis", title: "Lennar Q4 profit falls 97% to $14M and misses forecasts as new orders drop 20%", url: "https://stockanalysis.com/news/len-q4-fy2026-earnings-miss/" },
            date: "2026-12-16"
        },
        {
            headline: "Oracle jumps 10% on AI contracts while Wall Street cuts index targets",
            body: "Oracle rose <b>9.9%</b> on Tuesday, the best gain in the S&P 500. It gave a stronger revenue forecast and cited <b>$42 billion</b> in new contracts with Google and Meta. The rally did not spread to other tech names, and the semiconductor index closed down 0.5%. J.P. Morgan cut its S&P 500 target to 7,700. Jefferies cut its target to 8,200 from 9,000. The S&P 500 was down 6.1% for December at that close, on track for a fourth straight monthly decline. Nvidia was about 50% below its early-October record.",
            source: { name: "AP via News Tribune", title: "Oracle jumps but US stocks close down as energy", url: "https://www.newstribune.com/news/2026/dec/16/oracle-jumps-but-us-stocks-close-down-as-energy/" },
            date: "2026-12-15"
        },
        {
            headline: "Jobless claims drop to 181,000, well below forecasts, as continuing claims rise",
            body: "Initial jobless claims fell by 14,000 to <b>181,000</b> in the week ended December 12. Economists had expected about 195,000. Continuing claims rose by 30,000 to <b>1.65 million</b>. Layoffs remain low, but people who lose jobs are taking longer to find new ones. The report follows a November payroll report that showed a loss of 6,000 jobs.",
            jsc_angle: "Low layoffs help tenant stability, while slow hiring keeps demand for new space cautious.",
            source: { name: "Yahoo Finance", title: "Stock market today: Nasdaq soars 4%, Dow and S&P 500 jump as Nvidia leads tech rally", url: "https://finance.yahoo.com/markets/live/stock-market-today-thursday-december-17-dow-sp-500-nasdaq-lutnick-hearing-micron-earnings-on-deck-091548221.html" },
            date: "2026-12-17"
        }
    ],

    watch_next_week: [
        { when: "Mon Dec 21", what: "<b>Markets open after a volatile week.</b> Watch whether the chip rebound holds and how Micron's results are received." },
        { when: "Tue Dec 22", what: "<b>International Paper delists from London.</b> The company stays on the NYSE and keeps a 19.9% stake in DS Smith." },
        { when: "Wed Dec 23", what: "<b>PCE inflation and third-quarter GDP</b> are listed for this date on one market calendar. Confirm timing with BEA before relying on it." },
        { when: "Fri Dec 25", what: "<b>U.S. markets are closed for Christmas.</b> Trading resumes Monday Dec 28." }
    ],

    reading_links: [
        {
            title: "Industrial Absorption Hits 83M SF, the Strongest Quarter Since 2022",
            url: "https://www.credaily.com/newsletters/national/issue/industrial-absorption-hits-83m-sf-the-strongest-quarter-since-2022/",
            source: "CRE Daily",
            description: "Colliers says third-quarter absorption beat deliveries and pushed national vacancy down to 7.2%. Dallas-Fort Worth led all markets with 15.4M SF absorbed."
        },
        {
            title: "Apartment Construction Starts Fall to Their Lowest Level Since 2012",
            url: "https://www.credaily.com/newsletters/national/issue/apartment-construction-starts-fall-to-their-lowest-level-since-2012/",
            source: "CRE Daily",
            description: "About 76,000 units started in the third quarter, down 63% from the 2022 peak. Texas metros are down about 42% over the past year."
        },
        {
            title: "AI Could Erase 26.5M SF of Houston and Dallas-Fort Worth Office Demand by 2030",
            url: "https://www.credaily.com/newsletters/texas/issue/ai-could-erase-26-5m-sf-of-houston-and-dallas-fort-worth-office-demand-by-2030/",
            source: "CRE Daily",
            description: "A Newmark model puts Houston and DFW among the hardest hit of 50 markets. It assumes only about a quarter of potential automation is adopted within five years."
        }
    ],

    rates: {
        "30-Day Avg SOFR":    { current: "3.996%", one_mo_ago: "3.920%", one_yr_ago: "3.928%" },
        "10-Year Treasury":   { current: "4.900%", one_mo_ago: "5.120%", one_yr_ago: "4.150%" },
        "Eff. Federal Funds": { current: "4.140%", one_mo_ago: "3.880%", one_yr_ago: "3.640%" },
        "Prime Rate":         { current: "7.250%", one_mo_ago: "7.000%", one_yr_ago: "6.750%" }
    },

    // Fixed ticker set — see STOCK_TABLE in validate-data.js. Live Finnhub
    // data overwrites these on page load; keep them reasonably current.
    stocks: {
        "Indices": [
            { company: "S&P 500",              ticker: "SPX",  price: 7196.60, day_pct:  3.19, ytd_pct:  5.1,  high_52w: 7820.00,  vs_high: -8.0, low_52w: 5101.63,  vs_low: 41.1 },
            { company: "Dow Jones Industrial", ticker: "DJI",  price: 48973.79, day_pct:  2.21, ytd_pct:  1.9,  high_52w: 54300.00, vs_high: -9.8, low_52w: 37830.66, vs_low: 29.5 },
            { company: "Nasdaq Composite",     ticker: "COMP", price: 24420.18, day_pct:  4.14, ytd_pct:  5.1,  high_52w: 27693.00, vs_high: -11.8, low_52w: 15685.33, vs_low: 55.7 }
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
