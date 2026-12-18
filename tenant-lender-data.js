// Tenant & Lender News — Week of December 18, 2026
// Rewritten each Friday by the auto-update. Schema and limits are enforced
// by validate-data.js — run `node validate-data.js` before committing.

const TENANT_LENDER_NEWS = {
    date: "December 18, 2026",
    last_scan: "2026-12-18T13:10:00Z",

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
            headline: "International Paper delists from London December 22 after DS Smith spin-off",
            summary: "International Paper finished spinning off DS Smith plc on December 7 and keeps about <b>19.9%</b> of it. It will delist from the London exchange on <b>December 22</b> and stay on the NYSE. The company expects to exit with about $7.5 billion of debt.",
            relevance: "A Centerpoint tenant is now a North America-focused company. Watch for any footprint changes.",
            source: "PR Newswire",
            date: "2026-12-07"
        },
        {
            level: "MEDIUM",
            company: "Industry",
            cat: "Industry",
            headline: "Hot producer prices lift odds of a January Fed hike to 83%",
            summary: "Core producer prices rose <b>0.4%</b> in November, double forecasts. Futures now put the odds of a January Fed hike at <b>82.7%</b>, up from about 67% a week earlier. The Dow fell 786 points on Tuesday before a chip-led rebound on Thursday.",
            relevance: "Floating-rate borrowers across the watchlist should plan for another hike. Volatile markets can delay refinancings and new commitments.",
            source: "AP / Yahoo Finance",
            date: "2026-12-15"
        },
        {
            level: "GENERAL",
            company: "Barings",
            cat: "Lender",
            headline: "Barings provides $130 million loan for a Nashville project",
            summary: "Barings announced on December 9 a <b>$130 million</b> loan to AJ Capital Partners for its Wedgewood Village project in Nashville. It also announced financing for an acquisition of Integris Composites on December 10.",
            relevance: "A lender on the company's hotel financings is actively committing capital. That is a mild positive for credit availability.",
            source: "Barings",
            date: "2026-12-09"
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
        "DNP Imagingcomm America",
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
        "Hall Group",
        "PACE Equity",
        "Hartford Insurance",
        "Pinnacle Bank",
        "Compatriot Capital (Sammons)"
    ]
};
