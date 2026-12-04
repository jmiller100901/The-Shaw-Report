// Tenant & Lender News — Week of December 4, 2026
// Rewritten each Friday by the auto-update. Schema and limits are enforced
// by validate-data.js — run `node validate-data.js` before committing.

const TENANT_LENDER_NEWS = {
    date: "December 4, 2026",
    last_scan: "2026-12-04T13:30:00Z",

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
            headline: "International Paper completes EMEA spin-off December 7 as DS Smith",
            summary: "International Paper's board approved spinning off its EMEA packaging business as <b>DS Smith plc</b>. Holders of record on <b>December 3</b> receive shares, and the distribution is expected December 7. IP keeps about <b>19.9%</b> of the new company and stays listed on the NYSE. Its London listing ends after December 21.",
            relevance: "A Centerpoint tenant is reshaping its corporate structure. The U.S. business remains with the NYSE-listed parent.",
            source: "PR Newswire / Finviz",
            date: "2026-12-03"
        },
        {
            level: "MEDIUM",
            company: "Industry",
            cat: "Industry",
            headline: "Fed meets December 8-9 with a quarter-point hike widely expected",
            summary: "The 10-year Treasury yield rose to <b>5.06%</b> and the 2-year to <b>4.84%</b> this week. The Fed held at 3.75% to 4.00% in October with two dissents in favor of a hike. Markets expect a hike at the December meeting. November CPI follows on <b>December 10</b>.",
            relevance: "Floating-rate borrowers across the watchlist should plan for higher debt costs. Tenants in logistics and manufacturing face the same financing pressure.",
            source: "Dean FI / CRE Daily",
            date: "2026-12-03"
        },
        {
            level: "MEDIUM",
            company: "Industry",
            cat: "Industry",
            headline: "Indiana bank fails on apartment loans, largest U.S. failure since 2024",
            summary: "Regulators closed United Fidelity Bank, with <b>$5.9 billion</b> in assets, on November 27. About 89% of its loans were backed by apartments. The FDIC estimates a <b>$1.83 billion</b> hit to its insurance fund. First Citizens is acquiring substantially all assets.",
            relevance: "Regional lenders with concentrated books may tighten credit. Underwriting scrutiny is likely to rise for borrowers across the watchlist.",
            source: "CRE Daily",
            date: "2026-12-01"
        },
        {
            level: "GENERAL",
            company: "Industry",
            cat: "Industry",
            headline: "DFW industrial supply stays tight at 1.4 years despite record building",
            summary: "CoStar data shows newer logistics buildings in Houston and DFW would take about <b>1.4 years</b> of demand to fill. DFW absorbed a record <b>48.9 million square feet</b> over the past year. Mid-sized buildings of 100,000 to 200,000 square feet have about two years of supply.",
            relevance: "Tight big-box supply supports Texas industrial landlords and their lenders. Mid-sized product leases more slowly.",
            source: "CRE Daily / CoStar",
            date: "2026-12-02"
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
        "Barings",
        "Hall Group",
        "PACE Equity",
        "Hartford Insurance",
        "Pinnacle Bank",
        "Compatriot Capital (Sammons)"
    ]
};
