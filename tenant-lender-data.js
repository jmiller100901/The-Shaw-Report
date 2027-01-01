// Tenant & Lender News — Week of January 1, 2027
// Rewritten each Friday by the auto-update. Schema and limits are enforced
// by validate-data.js — run `node validate-data.js` before committing.

const TENANT_LENDER_NEWS = {
    date: "January 1, 2027",
    last_scan: "2027-01-01T13:12:00Z",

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
            company: "Industry",
            cat: "Industry",
            headline: "Hawkish Fed minutes lift January hike odds to 85%",
            summary: "Minutes of the December 8-9 Fed meeting showed almost all officials expect more rate hikes, and a couple favored a half-point move. CME data put the odds of a January hike at <b>85%</b>. The 10-year Treasury yield ended the week near <b>5.06%</b>, and the next Fed decision is January 27.",
            relevance: "Floating-rate borrowers across the watchlist should plan for higher rates into 2027. Lenders may price new construction and takeout loans more cautiously.",
            source: "AP / Federal Reserve",
            date: "2026-12-30"
        },
        {
            level: "LOW",
            company: "Industry",
            cat: "Industry",
            headline: "Oil jumps 7% on Iran strike reports, lifting fuel costs for logistics",
            summary: "Brent crude rose about <b>7%</b> to near $90 a barrel on Thursday after reports that President Trump is weighing new strikes on Iran. Brent is up <b>48%</b> for 2026.",
            relevance: "Higher diesel costs squeeze logistics and distribution tenants. Persistent oil strength also keeps rate pressure on borrowers.",
            source: "Korea Times",
            date: "2026-12-31"
        },
        {
            level: "GENERAL",
            company: "Industry",
            cat: "Industry",
            headline: "Dallas leads the nation in industrial rent growth at 7.9%",
            summary: "Dallas industrial rents rose <b>7.9%</b> from a year earlier in November, the fastest of any major metro. About <b>39.4 million SF</b> is under construction locally. National vacancy is 9.2%.",
            relevance: "Rent momentum supports Texas industrial landlords. A large local pipeline still means competition for tenants.",
            source: "REjournals / CommercialCafe",
            date: "2026-12-29"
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
        "International Paper",
        "Kuehne + Nagel",
        "W Industries",
        "Xingyu Lighting",
        "Busey Bank",
        "Huntington Bank",
        "Fifth Third Bank",
        "Inwood National Bank",
        "Barings",
        "Simmons Bank",
        "Hall Group",
        "PACE Equity",
        "Hartford Insurance",
        "Pinnacle Bank",
        "Compatriot Capital (Sammons)"
    ]
};
