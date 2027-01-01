// Friday Finance — Week of January 1, 2027
// Rewritten each Friday by the auto-update. Schema and limits are enforced
// by validate-data.js — run `node validate-data.js` before committing.

const FRIDAY_FINANCE = {
    date: "January 1, 2027",
    date_short: "1.1.27",

    quote: {
        text: "The investor's chief problem, and even his worst enemy, is likely to be himself.",
        author: "Benjamin Graham"
    },

    // 10-12 symbols. Always SPX, DJIA, IXIC. Live Finnhub data overwrites on page load.
    ticker_bar: [
        { symbol: "SPX",   price: "7,331",   change_pct: -0.84 },
        { symbol: "DJIA",  price: "49,963",  change_pct: -0.98 },
        { symbol: "IXIC",  price: "24,730",  change_pct: -0.83 },
        { symbol: "NVDA",  price: "—",       change_pct: -2.50 },
        { symbol: "AVGO",  price: "—",       change_pct: -1.70 },
        { symbol: "MU",    price: "—",       change_pct: -2.40 },
        { symbol: "GOOGL", price: "—",       change_pct: -1.20 },
        { symbol: "DJT",   price: "—",       change_pct: -10.10 },
        { symbol: "OKTA",  price: "—",       change_pct:  5.30 },
        { symbol: "CRWD",  price: "—",       change_pct:  3.10 }
    ],

    stories: [
        {
            headline: "Hawkish Fed minutes push stocks lower for a third straight day",
            body: "The S&P 500 fell <b>0.8%</b> to 7,331.44 on Wednesday, its third straight loss. The Dow dropped 1% and the Nasdaq 0.8%, and the S&P is on pace for a fourth monthly decline. Minutes of the December 8-9 Fed meeting showed every participant backed the quarter-point hike to 4.00%-4.25%. Almost all expect further increases, and a couple favored a half-point move. Most officials said progress toward 2% inflation has stalled, with PCE inflation at 3.8% in October. CME Group data show an <b>85%</b> chance of another quarter-point hike in January, up from 63% a month earlier. Volume was light and the hoped-for year-end rally never arrived. U.S. markets are closed today for New Year's Day.",
            jsc_angle: "Markets are pricing another hike on January 27, so SOFR and prime should be modeled higher. Floating-rate construction loans reprice quickly.",
            source: { name: "AP via WPTF", title: "Wall Street's losses mount in final stretch of 2026 as U.S. stocks fall for third straight day", url: "https://www.wptf.com/2026/12/30/the-closing-bell-wall-streets-losses-mount-in-final-stretch-of-2026-as-u-s-stocks-fall-for-third-straight-day/" },
            date: "2026-12-30"
        },
        {
            headline: "Oil jumps 7% as Trump weighs new Iran strikes, capping a 48% year",
            body: "Brent crude rose about <b>7%</b> to near $90 a barrel on Thursday, and U.S. crude gained about 6% to roughly $80.90. Reports that President Trump is weighing fresh strikes on Iran drove the move. His top security officials met to discuss next steps in the war, and Iran said it was ready for a return to all-out fighting. Houthi attacks on Saudi Arabia added pressure, and thin holiday trading likely amplified the jump. Brent is up <b>48%</b> for 2026 and U.S. crude is up 41%, their biggest annual gains since 2021. Brent had fallen 3.2% to $84.35 the day before.",
            jsc_angle: "Diesel and fuel costs squeeze logistics tenants' margins. Higher oil also keeps inflation and rate pressure alive.",
            source: { name: "Korea Times", title: "Oil surges 7% as Trump weighs resuming Iran strikes", url: "https://www.koreatimes.co.kr/world/20270101/oil-surges-7-as-trump-weighs-resuming-iran-strikes" },
            date: "2026-12-31"
        },
        {
            headline: "Chip export law takes effect Friday without Trump's signature; China threatens retaliation",
            body: "The Export Controls Modernization Act of 2026 becomes law on <b>January 1</b> after Trump said Sunday he would not sign it. Congress passed the bill unanimously. It requires location verification or other safeguards on exported advanced chips, raises penalties and bans sales of Nvidia's Blackwell chips to China. Trump called the bill unnecessary and harmful to relations with China. Beijing warned of retaliation, and Trump blamed the bill for China ending its pledge to buy U.S. farm goods. Chipmakers fell Wednesday ahead of the start date, with Micron down 2.4%, Broadcom down 1.7% and Nvidia down 2.5%.",
            jsc_angle: "A renewed trade fight is the risk for import-dependent tenants and Texas port volumes. Watch for tariff or supply retaliation.",
            source: { name: "Arab News", title: "Trump says he won't sign chips export control bill but it can become law without him", url: "https://www.arabnews.com/world/trump-says-he-wont-sign-chips-export-control-bill-but-it-can-become-law-without-him-3017990" },
            date: "2026-12-28"
        },
        {
            headline: "The 10-year Treasury yield ends 2026 at 5.06%, up from 4.14% a year ago",
            body: "The 10-year Treasury yield stood at <b>5.06%</b> on December 30, up from 4.93% a month earlier and 4.14% a year ago. The 2-year yield was 4.83% and the 30-year was 5.47%. The gap between the 10-year and the 2-year has narrowed to 0.23 points from 0.71 a year ago. The effective federal funds rate is <b>4.14%</b> and the prime rate is 7.25% after December's hike. The 30-day average SOFR is 4.11%. The 10-year slipped from 5.07% the day before as bonds eased.",
            jsc_angle: "A benchmark above 5% raises the cost of permanent takeout loans. Prime at 7.25% lifts bank construction loan costs.",
            source: { name: "FRED, St. Louis Fed", title: "Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity", url: "https://fred.stlouisfed.org/series/DGS10" },
            date: "2026-12-30"
        },
        {
            headline: "Dallas leads the nation in industrial rent growth at 7.9%",
            body: "Dallas posted the fastest industrial rent growth of any major metro in November, up <b>7.9%</b> from a year earlier. Average rent was $7.37 a foot, against a national average of $9.45. About <b>39.4 million SF</b> is under construction in Dallas, the largest pipeline among the markets cited, ahead of Phoenix at 31.8 million. Nationally, vacancy is 9.2% and 512.6 million SF is under construction. Starts reached 362.9 million SF through November, above any full year from 2023 to 2025. New leases average only 72 cents a foot above existing rents, the thinnest premium this decade.",
            jsc_angle: "Rent momentum supports lease-up at Texas parks, but the large local pipeline means competition for tenants.",
            source: { name: "REjournals", title: "Latest industrial research: good news for Chicago, other Midwest cities", url: "https://rejournals.com/latest-industrial-research-good-news-for-chicago-other-midwest-cities/" },
            date: "2026-12-29"
        }
    ],

    watch_next_week: [
        { when: "Mon Jan 4", what: "<b>U.S. markets reopen.</b> Watch whether chipmakers hold up after the export law takes effect and whether oil keeps its Thursday gain." },
        { when: "Fri Jan 8", what: "<b>December jobs report.</b> Payrolls fell 6,000 in November, so the Fed will read this closely." },
        { when: "Wed Jan 13", what: "<b>December CPI.</b> A hot print would lift January hike odds further." },
        { when: "Wed Jan 27", what: "<b>FOMC decision.</b> CME data put the odds of a quarter-point hike at 85% as of December 30." },
        { when: "Mon Feb 2", what: "<b>International Paper reports fourth-quarter results.</b> International Paper is a Centerpoint tenant." }
    ],

    reading_links: [
        {
            title: "December 2026 U.S. Industrial Report",
            url: "https://www.commercialcafe.com/blog/national-industrial-report/",
            source: "CommercialCafe",
            description: "Yardi Matrix data on vacancy, rents and the construction pipeline by metro, including Dallas."
        },
        {
            title: "Cushman & Wakefield Bets CRE's 2027 Recovery on Income, Not Rate Relief",
            url: "https://www.credaily.com/newsletters/national/issue/cushman-wakefield-bets-cres-2027-recovery-on-income-not-rate-relief/",
            source: "CRE Daily",
            description: "The firm's 2027 outlook by sector, with industrial absorption of 250M SF and values 15% below the 2022 peak."
        },
        {
            title: "Minutes of the Federal Open Market Committee, December 8-9, 2026",
            url: "https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm",
            source: "Federal Reserve",
            description: "The full record of why officials raised rates and how many more hikes they expect."
        }
    ],

    rates: {
        "30-Day Avg SOFR":    { current: "4.114%", one_mo_ago: "3.933%", one_yr_ago: "3.787%" },
        "10-Year Treasury":   { current: "5.060%", one_mo_ago: "4.930%", one_yr_ago: "4.140%" },
        "Eff. Federal Funds": { current: "4.140%", one_mo_ago: "3.890%", one_yr_ago: "3.640%" },
        "Prime Rate":         { current: "7.250%", one_mo_ago: "7.000%", one_yr_ago: "6.750%" }
    },

    // Fixed ticker set — see STOCK_TABLE in validate-data.js. Live Finnhub
    // data overwrites these on page load; keep them reasonably current.
    stocks: {
        "Indices": [
            { company: "S&P 500",              ticker: "SPX",  price: 7331.44, day_pct: -0.84, ytd_pct:  7.1,  high_52w: 7820.00,  vs_high: -6.3, low_52w: 5101.63,  vs_low: 43.7 },
            { company: "Dow Jones Industrial", ticker: "DJI",  price: 49962.51, day_pct: -0.98, ytd_pct:  4.0,  high_52w: 54300.00, vs_high: -8.0, low_52w: 37830.66, vs_low: 32.1 },
            { company: "Nasdaq Composite",     ticker: "COMP", price: 24729.82, day_pct: -0.83, ytd_pct:  6.4,  high_52w: 27693.00, vs_high: -10.7, low_52w: 15685.33, vs_low: 57.7 }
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
