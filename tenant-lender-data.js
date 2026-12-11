// Tenant & Lender News — Week of December 11, 2026
// Rewritten each Friday by the auto-update. Schema and limits are enforced
// by validate-data.js — run `node validate-data.js` before committing.

const TENANT_LENDER_NEWS = {
    date: "December 11, 2026",
    last_scan: "2026-12-11T13:30:00Z",

    // Jackson Shaw watchlist. Fixed — see WATCHLIST in validate-data.js.
    companies: [
        { id: "t01", name: "Aalo Atomics",                        cat: "Tenant" },
        { id: "t02", name: "Baer Manufacturing / Hunt Electric",  cat: "Tenant" },
        { id: "t03", name: "Bright Events",                       cat: "Tenant" },
        { id: "t04", name: "C3 Presents",                         cat: "Tenant" },
        { id: "t05", name: "Canteen",                             cat: "Tenant" },
        { id: "t06", name: "Clopay",                              cat: "Tenant" },
        { id: "t07", name: "Control Panels",                      cat: "Tenant" },
        { id: "t08", name: "DNP Imagingcomm America",             cat: "Tenant" },
        { id: "t09", name: "Duroshox",                            cat: "Tenant" },
        { id: "t10", name: "Grander Distribution",                cat: "Tenant" },
        { id: "t11", name: "International Paper",                 cat: "Tenant" },
        { id: "t12", name: "Kuehne + Nagel",                      cat: "Tenant" },
        { id: "t13", name: "W Industries",                        cat: "Tenant" },
        { id: "t14", name: "Xingyu Lighting",                     cat: "Tenant" },
        { id: "l01", name: "Busey Bank",                          cat: "Lender" },
        { id: "l02", name: "Huntington Bank",                     cat: "Lender" },
        { id: "l03", name: "Fifth Third Bank",                    cat: "Lender" },
        { id: "l04", name: "Inwood National Bank",                cat: "Lender" },
        { id: "l05", name: "Simmons Bank",                        cat: "Lender" },
        { id: "l06", name: "Barings",                             cat: "Lender" },
        { id: "l07", name: "Hall Group",                          cat: "Lender" },
        { id: "l08", name: "PACE Equity",                         cat: "Lender" },
        { id: "l09", name: "Hartford Insurance",                  cat: "Lender" },
        { id: "l10", name: "Pinnacle Bank",                       cat: "Lender" },
        { id: "e01", name: "Compatriot Capital (Sammons)",        cat: "Equity Partner" }
    ],

    // Only real news goes here. HIGH → MEDIUM → LOW → GENERAL.
    // headline ≤ 14 words · summary ≤ 5 sentences · relevance ≤ 2 sentences
    // date = the date of the news, YYYY-MM-DD. Nothing older than 75 days.
    alerts: [
        {
            level: "MEDIUM",
            company: "International Paper",
            cat: "Tenant",
            headline: "International Paper completes DS Smith spin-off and delists from London December 22",
            summary: "International Paper finished spinning off its EMEA packaging business as <b>DS Smith plc</b> on December 7. IP keeps about <b>19.9%</b> of the new company and plans to sell the stake within 12 to 18 months. It expects to exit with about <b>$7.5 billion</b> of debt. IP will delist from the London exchange on <b>December 22</b> and stay on the NYSE. Its CEO called 2027 a \"slog\" for demand.",
            relevance: "A Centerpoint tenant is now a North America-focused company with a cautious demand outlook. Watch for any footprint changes as it integrates.",
            source: "Packaging Dive / PR Newswire",
            date: "2026-12-07"
        },
        {
            level: "MEDIUM",
            company: "Industry",
            cat: "Industry",
            headline: "Fed hikes to 4%-4.25% and Dow drops 1,587 points the next day",
            summary: "The Fed raised rates a quarter point on December 9 in a <b>12 to 0</b> vote. It signaled at least two more hikes in 2027. November CPI held at <b>3.7%</b> on Thursday. The Dow fell <b>3.1%</b> that day and the S&P 500 fell 2.9%.",
            relevance: "Floating-rate borrowers across the watchlist face higher debt costs through 2027. A volatile market can delay refinancings and new commitments.",
            source: "Federal Reserve / ABC News",
            date: "2026-12-10"
        },
        {
            level: "LOW",
            company: "Industry",
            cat: "Industry",
            headline: "Texas industrial oversupply tops 113 million square feet as rents slip",
            summary: "The Texas Real Estate Research Center counts more than <b>113 million square feet</b> of industrial oversupply since 2020. Warehouse vacancy is near <b>10%</b> and warehouse rent growth is 0.8%. Austin and Houston posted year-over-year rent declines in 2026.",
            relevance: "Landlords and lenders in Texas should expect slower leasing and flat rents for warehouse product. Well-leased large boxes still trade.",
            source: "CRE Daily",
            date: "2026-12-09"
        },
        {
            level: "GENERAL",
            company: "DNP Imagingcomm America",
            cat: "Tenant",
            headline: "Dai Nippon Printing plans ¥43 billion glass substrate line in Japan",
            summary: "The parent of a Landis Ridge tenant announced a mass-production line for glass core substrates on December 3. It plans to invest <b>¥43 billion</b> over fiscal 2026 to 2028. Operations are set to start in 2028, with mass production targeted for fiscal 2030.",
            relevance: "The parent is investing for growth in semiconductor materials. The plan has no stated effect on the U.S. imaging business.",
            source: "XenoSpectrum",
            date: "2026-12-03"
        }
    ],

    // Watchlist names scanned this week with nothing material to report.
    quiet: [
        "Aalo Atomics",
        "Baer Manufacturing / Hunt Electric",
        "Bright Events",
        "C3 Presents",
        "Canteen",
        "Clopay",
        "Control Panels",
        "Duroshox",
        "Grander Distribution",
        "Kuehne + Nagel",
        "W Industries",
        "Xingyu Lighting",
        "Busey Bank",
        "Huntington Bank",
        "Fifth Third Bank",
        "Inwood National Bank",
        "Simmons Bank",
        "Barings",
        "Hall Group",
        "PACE Equity",
        "Hartford Insurance",
        "Pinnacle Bank",
        "Compatriot Capital (Sammons)"
    ]
};
