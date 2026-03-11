export type ConfidenceLevel = "High" | "Medium" | "Low";

export interface AdminPolicy {
  summary: string;
  mechanism: string;
  helped: string;
  hurt: string;
}

export interface Evidence {
  indicator: string;
  biden: string;
  trump: string;
}

export interface Topic {
  slug: string;
  title: string;
  summary: string;
  biden: AdminPolicy;
  trump: AdminPolicy;
  evidence: Evidence[];
  confidence: {
    biden: ConfidenceLevel;
    trump: ConfidenceLevel;
  };
  unresolved: string;
}

export const topics: Topic[] = [
  {
    slug: "inflation-prices",
    title: "Inflation & Prices",
    summary:
      "How stimulus spending and tariff policy each shaped consumer prices — and why disentangling domestic from global factors remains difficult.",
    biden: {
      summary:
        "The $1.9 trillion American Rescue Plan (2021) sent direct stimulus checks, expanded child tax credits, and extended unemployment benefits, fueling a rapid demand surge while global supply chains were still constrained. CPI peaked at 9.0% year-over-year in June 2022. The Inflation Reduction Act (2022) later targeted energy and healthcare costs. By mid-2024, inflation had returned near the Fed's 2% target as supply chains normalized and the Fed raised rates aggressively.",
      mechanism:
        "Massive fiscal stimulus boosted aggregate demand against restricted supply, driving prices up. Later, supply-chain normalization and Fed tightening cooled inflation.",
      helped:
        "Workers and families benefited from stimulus payments and the rapid employment recovery that followed. Low-income households received direct income support during the pandemic crisis.",
      hurt:
        "All consumers faced the highest inflation in 40 years. Real wages fell in 2021–2022, eroding purchasing power, especially for fixed-income households and those without assets to hedge against inflation.",
    },
    trump: {
      summary:
        "New tariffs were imposed across a broad range of imports, and the 2025 Reconciliation Act extended the 2017 TCJA tax cuts. Core goods inflation rose 1.5% year-over-year by September 2025 as import costs climbed. Tax cuts added short-term demand stimulus, though their inflationary impact is harder to isolate.",
      mechanism:
        "Tariffs directly raise the cost of imported goods, passed through to consumers and businesses. Tax cuts increase disposable income, potentially adding demand-side pressure.",
      helped:
        "Domestic producers in tariff-protected industries gained a price advantage. Households benefited from lower tax bills in the short term.",
      hurt:
        "Consumers and businesses that rely on imports faced higher costs. Industries dependent on imported inputs saw margins squeezed. The combined fiscal cost of tax cuts may fuel future inflation.",
    },
    evidence: [
      {
        indicator: "CPI Inflation",
        biden: "Peaked at 9.0% YoY (June 2022), then declined to near target by mid-2024",
        trump: "Upward pressure on consumer prices due to tariffs",
      },
      {
        indicator: "Core Goods Inflation",
        biden: "Not specified",
        trump: "Rose 1.5% YoY (September 2025)",
      },
      {
        indicator: "Import Prices",
        biden: "Not specified",
        trump: "Direct increase from tariffs; cost split between firms and consumers",
      },
    ],
    confidence: { biden: "High", trump: "Medium" },
    unresolved:
      "The exact share of the 2022 inflation peak attributable to domestic stimulus versus global supply shocks (pandemic, Ukraine war) remains debated. The long-term inflationary impact of 2025 tariffs is still unfolding.",
  },
  {
    slug: "employment-labor",
    title: "Employment & Labor Markets",
    summary:
      "Rapid post-pandemic job recovery versus signs of labor market softening — and the role of fiscal stimulus, deregulation, and immigration policy.",
    biden: {
      summary:
        "The American Rescue Plan, Infrastructure Investment and Jobs Act, and pro-union policies drove a rapid labor market recovery. Monthly job creation averaged 402,000 through February 2024. Unemployment fell to 3.6% (2022–2023 average) — the longest stretch below 4% since 1953. Wage growth was strongest at the bottom of the income distribution.",
      mechanism:
        "Fiscal stimulus sustained consumer demand, incentivizing hiring. Infrastructure investment created direct and indirect jobs. Pro-labor policies supported wage gains.",
      helped:
        "Low-wage workers saw the strongest wage gains. Unemployed workers benefited from extended benefits during the transition. Sectors like construction and manufacturing added jobs.",
      hurt:
        "Some sectors experienced labor shortages, partly attributed to extended unemployment benefits. Employers in hospitality and retail faced difficulty filling positions, contributing to inflationary wage-price dynamics.",
    },
    trump: {
      summary:
        "The focus shifted to deregulation, TCJA tax cut extensions, and restrictive immigration policy (mass deportation proposals, reduced visa processing). By 2025, unemployment rose to 4.6% — the highest since 2020. Job creation slowed significantly and real wage growth decelerated.",
      mechanism:
        "Deregulation and tax cuts were intended to lower business costs and spur hiring. Immigration restrictions aimed to tighten labor supply and raise wages for native workers, but also reduced available labor in key sectors.",
      helped:
        "Businesses benefited from reduced regulatory burden. Proponents argue that tighter labor supply should eventually raise wages for existing workers.",
      hurt:
        "Workers faced a weakening labor market with rising unemployment. Sectors dependent on immigrant labor (agriculture, construction) faced acute shortages. Real wage growth decelerated across the board.",
    },
    evidence: [
      {
        indicator: "Unemployment Rate",
        biden: "Average 3.6% (2022–2023); 4.3% (July 2024)",
        trump: "Rose to 4.6% (2025)",
      },
      {
        indicator: "Monthly Job Creation",
        biden: "Average 402,000 (through Feb 2024)",
        trump: "Significant decline (2025)",
      },
      {
        indicator: "Real Wage Growth",
        biden: "Strong, especially for lower-income workers",
        trump: "Declining in real terms",
      },
    ],
    confidence: { biden: "High", trump: "Medium" },
    unresolved:
      "How much of Biden-era recovery was natural post-pandemic rebound versus policy-driven? What is the long-term impact of immigration restrictions on labor supply and wages under Trump?",
  },
  {
    slug: "wages-income",
    title: "Wages & Household Income",
    summary:
      "Real wage gains versus inflation erosion — and whether tax cuts or worker-support policies do more to raise household living standards.",
    biden: {
      summary:
        "Policies included the expanded Child Tax Credit, support for unionization, and proposed (though not enacted) federal minimum wage increases. Nominal wages grew significantly, especially for low-income workers, but high inflation eroded real gains in 2021–2022. Median household income rose modestly. By 2024, 35% of households earning under $50K were living paycheck to paycheck.",
      mechanism:
        "Direct transfers (stimulus, child tax credits) boosted disposable income. Pro-labor policies and tight labor markets pushed up wages at the bottom. Inflation partially offset these gains.",
      helped:
        "Low-income workers saw the largest nominal wage increases. Families with children benefited from the expanded Child Tax Credit. The gap between top and bottom earners narrowed.",
      hurt:
        "Middle-class households faced inflation that outpaced wage growth in some periods. The share of households living paycheck to paycheck remained elevated despite nominal gains.",
    },
    trump: {
      summary:
        "TCJA tax cut extensions and restrictive immigration policy were the primary levers. Real wages declined in 2025, and median household income growth was modest — only $550 in a comparable period, significantly below prior administrations. The promised trickle-down from tax cuts to broad-based wage growth has not materialized in early data.",
      mechanism:
        "Tax cuts increase after-tax income directly. Immigration restrictions aim to reduce labor competition and push wages up. However, tariff-driven inflation erodes purchasing power.",
      helped:
        "High-income earners and corporations benefited most directly from tax cuts. Proponents argue the business-friendly environment will eventually lift all wages.",
      hurt:
        "Real wages fell for most workers. Median household income growth was negligible. The gap between stated policy goals (higher wages) and outcomes (stagnant or declining real wages) widened.",
    },
    evidence: [
      {
        indicator: "Real Wage Growth",
        biden: "Positive at times, especially for low-income; inflation eroded gains",
        trump: "Declining; nominal growth did not outpace inflation",
      },
      {
        indicator: "Median Household Income",
        biden: "Modest increase",
        trump: "Only $550 increase in comparable period",
      },
      {
        indicator: "Households Living Paycheck to Paycheck",
        biden: "35% of households earning <$50K (Oct 2024) vs. 32% in 2019",
        trump: "Trend suggests persistent challenge",
      },
    ],
    confidence: { biden: "Medium", trump: "Medium" },
    unresolved:
      "The interaction between inflation and real wage growth is complex. Long-term impact of fiscal and immigration policy on income distribution remains uncertain under both administrations.",
  },
  {
    slug: "gdp-investment",
    title: "GDP & Business Investment",
    summary:
      "Post-pandemic growth acceleration versus deregulation-driven expansion — and whether public or private investment delivers better long-term returns.",
    biden: {
      summary:
        "The Infrastructure Investment and Jobs Act ($550B in new infrastructure), CHIPS and Science Act, and Inflation Reduction Act drove massive public and private investment. Real GDP grew 5.9% in 2021 — the fastest since 1984. Record new business applications signaled strong entrepreneurial activity. Investment in manufacturing, semiconductors, and clean energy surged.",
      mechanism:
        "Public investment in infrastructure and strategic sectors created demand and crowded in private investment. Fiscal incentives and subsidies lowered costs for domestic manufacturing expansion.",
      helped:
        "Construction, manufacturing, and clean energy sectors received direct investment. Communities near new semiconductor and EV battery plants gained jobs. Entrepreneurs benefited from a strong demand environment.",
      hurt:
        "Critics argue much of the 2021 GDP surge was natural pandemic recovery. The fiscal cost of public investment contributed to inflation and deficit concerns.",
    },
    trump: {
      summary:
        "Continued deregulation and TCJA extensions aimed to boost private-sector investment. GDP growth slowed to 2.2% in 2025, down from 2.8% in 2024. Business investment showed modest growth. Tariff revenues increased but created uncertainty that weighed on investment decisions.",
      mechanism:
        "Deregulation reduces compliance costs, incentivizing business expansion. Tax cuts increase after-tax returns on investment. Tariffs aimed to redirect investment toward domestic production.",
      helped:
        "Businesses benefited from lower regulatory and tax burdens. Some tariff-protected industries saw increased domestic demand for their products.",
      hurt:
        "Overall GDP growth decelerated. Businesses facing tariff-driven input cost increases saw reduced margins. Economic uncertainty from trade policy dampened investment confidence.",
    },
    evidence: [
      {
        indicator: "Real GDP Growth",
        biden: "5.9% (2021)",
        trump: "2.2% (2025), down from 2.8% (2024)",
      },
      {
        indicator: "Business Investment",
        biden: "Significant increase in new business applications and strategic-sector investment",
        trump: "Modest growth",
      },
      {
        indicator: "Productivity",
        biden: "Signs of recovery",
        trump: "Slower growth",
      },
    ],
    confidence: { biden: "High", trump: "Medium" },
    unresolved:
      "Long-term productivity impact of Biden-era infrastructure and technology investments. Whether Trump-era tax cuts and deregulation will meaningfully boost long-run GDP growth.",
  },
  {
    slug: "taxes-fiscal",
    title: "Taxes & Fiscal Policy",
    summary:
      "Raising taxes on corporations and the wealthy to fund public investment versus cutting taxes to unleash private-sector growth — the perennial debate.",
    biden: {
      summary:
        "Proposed raising the corporate tax rate from 21% to 28%, increasing the top individual rate, and implementing a 15% minimum tax on large corporations (enacted via IRA 2022). Strengthened IRS enforcement. The goal was to fund infrastructure, clean energy, and social programs while reducing the deficit long-term.",
      mechanism:
        "Higher taxes on corporations and high earners generate revenue for public investment. Since high earners have a lower marginal propensity to consume, the growth impact may be modest. However, critics warn it could discourage private investment.",
      helped:
        "Public services and infrastructure received more funding. The fiscal framework aimed to reduce long-term deficits. Lower-income households benefited from funded social programs.",
      hurt:
        "Corporations and high-income individuals faced higher tax burdens. Some analysis suggested a slight short-term GDP reduction from proposed tax increases.",
    },
    trump: {
      summary:
        "Extended and expanded TCJA provisions, keeping the corporate rate at 21% and individual cuts intact. Federal revenues were projected to decline by trillions over the next decade. The expectation was that growth from tax cuts would partially offset revenue losses.",
      mechanism:
        "Tax cuts increase after-tax corporate profits and household disposable income, theoretically spurring investment and consumption. Without offsetting spending cuts, the deficit widens.",
      helped:
        "Corporations, business owners, and high-income households received the largest direct benefits. Some studies suggest modest long-term GDP boost.",
      hurt:
        "Federal revenues declined sharply, widening the deficit. Benefits were disproportionately concentrated among the wealthy, potentially increasing inequality.",
    },
    evidence: [
      {
        indicator: "Federal Revenue",
        biden: "Proposals to increase federal revenue by trillions over a decade",
        trump: "Revenue reduction of trillions over a decade",
      },
      {
        indicator: "Tax Burden Distribution",
        biden: "Increase on corporations and high earners",
        trump: "Broad reduction, with largest benefits to corporations and high earners",
      },
      {
        indicator: "GDP Impact",
        biden: "Mixed analysis; possible slight short-term reduction",
        trump: "Possible long-term boost; magnitude debated",
      },
    ],
    confidence: { biden: "Medium", trump: "Medium" },
    unresolved:
      "The optimal relationship between tax rates, public investment, and economic growth remains the central debate. Neither approach has a clear empirical edge in long-run GDP outcomes.",
  },
  {
    slug: "deficits-debt",
    title: "Deficits & Public Debt",
    summary:
      "Both administrations added trillions to the national debt — through different mechanisms and with different justifications.",
    biden: {
      summary:
        "Inherited a pandemic-era deficit and added ~$4.7 trillion to the national debt. The American Rescue Plan ($1.9T), IRA, and infrastructure spending drove costs. The deficit fell in FY2021–2022 as the economy recovered and stimulus expired, but long-term projections showed continued debt growth. The Fiscal Responsibility Act of 2023 suspended the debt ceiling through 2025.",
      mechanism:
        "Stimulus spending added to short-term deficits. The expectation was that economic recovery and future tax increases would improve the fiscal trajectory. In practice, spending exceeded revenue growth.",
      helped:
        "The economy avoided a deeper recession. Workers and families received critical support during the pandemic recovery. Infrastructure investment created long-term productive capacity.",
      hurt:
        "The national debt reached historically high levels relative to GDP. Rising debt service costs crowd out other spending. Future generations face the fiscal burden.",
    },
    trump: {
      summary:
        "Added ~$7.8 trillion to the national debt across the first term. TCJA extensions reduced federal revenue by trillions. FY2025 deficit was $1.8 trillion. CBO projections showed public debt reaching 120% of GDP by 2036. Tariff revenues offset only a fraction of tax cut costs.",
      mechanism:
        "Tax cuts reduce government revenue directly. Without matching spending cuts, the deficit grows. The theory of growth-driven revenue recovery has not fully materialized.",
      helped:
        "Taxpayers received short-term relief. Proponents argue that lower taxes create conditions for growth that will eventually improve the fiscal picture.",
      hurt:
        "The deficit and debt trajectory worsened significantly. Debt service costs rose. Long-term fiscal sustainability came under increasing strain, with potential consequences for interest rates and government borrowing capacity.",
    },
    evidence: [
      {
        indicator: "Federal Budget Deficit",
        biden: "Fell in 2021–2022 from pandemic highs, but remained elevated",
        trump: "$1.8 trillion in FY2025, with projected increases",
      },
      {
        indicator: "Public Debt as % of GDP",
        biden: "Continued increase, surpassing historical levels",
        trump: "Projected to reach 120% of GDP by 2036",
      },
      {
        indicator: "Debt Service Costs",
        biden: "Steadily increasing",
        trump: "Steadily increasing",
      },
    ],
    confidence: { biden: "High", trump: "High" },
    unresolved:
      "The sustainability of the national debt and the long-term consequences of both administrations' fiscal policies remain the critical open question. Neither party has offered a credible path to fiscal balance.",
  },
  {
    slug: "trade-tariffs",
    title: "Trade, Tariffs & Industrial Policy",
    summary:
      "Targeted industrial policy and supply-chain investment versus broad tariff protection — two different bets on American competitiveness.",
    biden: {
      summary:
        "Maintained many Trump-era tariffs (especially on China) while adding selective new ones. The core strategy was industrial policy: the CHIPS and Science Act and Inflation Reduction Act invested billions in domestic semiconductor manufacturing and clean energy. Trade policy emphasized strengthening labor rights in trade agreements and building allied supply chains.",
      mechanism:
        "Subsidies and tax credits lower the cost of domestic manufacturing, crowding in private investment. Tariffs raise import costs to improve domestic competitiveness. Supply-chain reshoring reduces vulnerability to foreign disruptions.",
      helped:
        "Semiconductor and clean energy sectors attracted record investment. Manufacturing communities gained new plants and jobs. The strategy aimed to reduce dependence on Chinese supply chains.",
      hurt:
        "Consumers and businesses paid higher costs from maintained tariffs. Critics argued the approach was overly protectionist and strained the rules-based trading system.",
    },
    trump: {
      summary:
        "Imposed broad tariffs across a wide range of imports, with a particular focus on China. Tariff revenues reached $194.8 billion in 2025, with 90% of the cost borne by U.S. firms and consumers. The trade deficit narrowed by $2.1 billion, driven mainly by services. Policy favored bilateral deals over multilateral agreements.",
      mechanism:
        "Tariffs raise the cost of imports, theoretically shifting demand to domestic producers. Deregulation and tax cuts lower business operating costs. Bilateral negotiations aim for country-specific concessions.",
      helped:
        "Some protected domestic industries gained market share. Tariff revenues provided government income. Proponents argue tariffs forced trading partners to negotiate.",
      hurt:
        "Consumers faced higher prices. Businesses dependent on imported inputs paid more. Retaliatory tariffs from other countries hurt U.S. exporters. Studies suggest tariffs may reduce long-run GDP and wages.",
    },
    evidence: [
      {
        indicator: "Tariffs Imposed",
        biden: "Maintained prior tariffs plus selective new ones",
        trump: "Broad tariffs across a wide range of goods",
      },
      {
        indicator: "Tariff Revenue",
        biden: "Not specified",
        trump: "$194.8B in 2025; 90% of cost borne by U.S.",
      },
      {
        indicator: "Manufacturing Investment",
        biden: "Significant increase, especially in semiconductors and clean energy",
        trump: "Modest growth, affected by trade uncertainty",
      },
    ],
    confidence: { biden: "High", trump: "High" },
    unresolved:
      "Whether Biden's industrial policy investments will deliver lasting competitive advantage. Whether Trump's tariffs can achieve meaningful structural change in trade patterns without long-run GDP costs.",
  },
  {
    slug: "immigration-labor",
    title: "Immigration & Labor Supply",
    summary:
      "A growing workforce through immigration versus restrictive policy aimed at protecting native wages — with sharply different economic consequences.",
    biden: {
      summary:
        "Adopted a more nuanced immigration approach: accelerated asylum and visa processing, addressed root causes of migration, and allowed increased immigrant entry. Federal Reserve studies found that Biden-era immigration significantly expanded the labor force, helping fill vacancies in industries facing worker shortages and moderating inflation.",
      mechanism:
        "Increased immigration expands the labor supply, alleviating shortages in key sectors (agriculture, construction, healthcare), moderating wage pressure, and contributing to GDP growth through higher production and consumer demand.",
      helped:
        "Employers in labor-scarce sectors found workers. Economic growth was supported by a larger workforce. Inflation was moderated as labor supply met demand.",
      hurt:
        "Critics argue border challenges strained public resources. Some native-born workers in directly competing sectors may have faced wage moderation.",
    },
    trump: {
      summary:
        "Continued restrictive immigration policy: mass deportation proposals, border wall expansion, reduced visa processing. The goal was to protect American workers' jobs and wages by tightening labor supply. However, analyses suggested significant potential workforce losses, particularly in agriculture and construction.",
      mechanism:
        "Reducing immigration shrinks the labor pool. In theory, this increases wages for remaining workers. In practice, labor shortages in immigrant-dependent sectors can reduce output, raise costs, and constrain economic growth.",
      helped:
        "Proponents argue native-born workers face less wage competition. Reduced pressure on some public services.",
      hurt:
        "Agriculture, construction, and other immigrant-dependent sectors faced acute labor shortages. Potential GDP reduction from a smaller workforce. Mass deportation carries enormous direct fiscal costs.",
    },
    evidence: [
      {
        indicator: "Workforce Growth",
        biden: "Significant contribution from immigration",
        trump: "Potential workforce loss from restrictive policies",
      },
      {
        indicator: "Job Vacancies",
        biden: "Immigration helped fill vacancies in key sectors",
        trump: "Potential labor shortage exacerbation",
      },
      {
        indicator: "GDP Impact",
        biden: "Fed studies show positive impact on growth",
        trump: "Potential long-term GDP reduction",
      },
    ],
    confidence: { biden: "High", trump: "High" },
    unresolved:
      "The optimal balance between border security, immigration management, and economic needs remains contentious. Long-term effects on demographics, labor force, and the economy require continued study.",
  },
  {
    slug: "housing-cost-of-living",
    title: "Housing & Cost of Living",
    summary:
      "An affordability crisis that neither administration has solved — through different approaches and with different trade-offs.",
    biden: {
      summary:
        "Promoted affordable housing construction, reduced regulatory barriers to development, provided rental and homebuying assistance, and implemented tenant protections. Despite these efforts, home prices and rents continued to rise, driven by strong demand (fueled partly by stimulus) and limited supply. General inflation compounded the cost-of-living squeeze.",
      mechanism:
        "Incentives for affordable housing construction increase supply. Rental assistance directly reduces household burden. However, demand-side stimulus and persistent inflation worked against affordability goals.",
      helped:
        "First-time homebuyers and renters received targeted assistance. Affordable housing programs expanded in some regions. Tenant protections improved renter stability.",
      hurt:
        "Home prices and rents rose faster than wages for many households. The general inflation environment eroded purchasing power. Some critics argued that regulations made homebuying harder and more expensive.",
    },
    trump: {
      summary:
        "Focused on deregulation to reduce construction costs and increase housing supply. Proposed reducing federal housing assistance programs, arguing the market should drive affordability. Immigration restrictions may have reduced housing demand long-term but also worsened construction labor shortages. In 2025, deregulation had limited impact on housing prices.",
      mechanism:
        "Deregulation aims to lower construction costs, increasing supply and reducing prices. Reduced federal programs shift responsibility to local governments and the private market. Immigration restrictions may reduce long-term demand but also shrink the construction workforce.",
      helped:
        "Developers benefited from reduced regulatory burden. Proponents argue market-based approaches are more efficient for long-term affordability.",
      hurt:
        "Low- and middle-income households continued to face unaffordable housing. Construction labor shortages (worsened by immigration policy) limited new supply. Reduced federal assistance increased insecurity for vulnerable households.",
    },
    evidence: [
      {
        indicator: "Home Prices",
        biden: "Increased; affordability remained a significant challenge",
        trump: "Modest growth; affordability still a concern",
      },
      {
        indicator: "Rents",
        biden: "Significant increases",
        trump: "Continued growth, slower pace",
      },
      {
        indicator: "Cost of Living",
        biden: "General inflation contributed to a cost-of-living crisis",
        trump: "Inflation continued to affect cost of living, at a more moderate rate",
      },
    ],
    confidence: { biden: "High", trump: "Medium" },
    unresolved:
      "The role of government in the housing market — regulation versus deregulation, subsidies versus market mechanisms — remains a central debate. Neither approach has demonstrably solved the affordability crisis.",
  },
  {
    slug: "financial-markets",
    title: "Financial Markets & Wealth",
    summary:
      "Regulation for systemic stability versus deregulation for market growth — and the persistent challenge of wealth inequality.",
    biden: {
      summary:
        "Oversaw market volatility driven by inflation and Fed rate hikes, followed by recovery in 2023. Strengthened crypto regulation, promoted clean-energy investment, and proposed higher capital gains taxes on the wealthy. Household wealth remained at historically high levels despite the 2022 correction.",
      mechanism:
        "Regulation and oversight aim to reduce systemic risk and protect investors. Higher capital gains taxes could reduce speculation and fund social programs. Fed rate hikes (independent of the administration) cooled asset prices.",
      helped:
        "Investor protections were strengthened. Clean-energy investment created new market opportunities. The 2023 market recovery benefited broad asset holders.",
      hurt:
        "Market volatility in 2022 reduced portfolio values temporarily. Crypto regulation created uncertainty in that sector. Proposed capital gains taxes concerned investors.",
    },
    trump: {
      summary:
        "Pursued broad financial deregulation, proposing to roll back post-2008 crisis rules. Maintained favorable capital gains tax treatment. Stock markets responded positively to deregulation and tax cut signals, with prices rising in 2025.",
      mechanism:
        "Deregulation reduces compliance costs for financial firms, potentially increasing risk-taking and returns. Lower capital gains taxes incentivize investment. The combination can drive asset prices up — but may also increase systemic risk.",
      helped:
        "Investors and financial firms benefited from deregulation and rising asset prices. Wealthy households with large portfolios saw wealth increase.",
      hurt:
        "Critics warn deregulation increases the risk of another financial crisis. Benefits concentrated among the wealthy, potentially worsening wealth inequality. Consumer protections may be weakened.",
    },
    evidence: [
      {
        indicator: "Stock Market Indices",
        biden: "Volatility in 2022; recovery in 2023",
        trump: "Increase in 2025",
      },
      {
        indicator: "Household Wealth",
        biden: "Historically high levels",
        trump: "Historically high levels",
      },
      {
        indicator: "Wealth Inequality",
        biden: "Persistent",
        trump: "Persistent",
      },
    ],
    confidence: { biden: "Medium", trump: "High" },
    unresolved:
      "The optimal level of financial regulation remains debated. Whether deregulation-driven gains are sustainable or create fragility. The long-term impact on wealth inequality under both approaches is uncertain.",
  },
  {
    slug: "manufacturing-competitiveness",
    title: "Manufacturing & Competitiveness",
    summary:
      "Public investment in strategic sectors versus tariff protection and deregulation — two theories of how to rebuild American industry.",
    biden: {
      summary:
        "The CHIPS and Science Act and Inflation Reduction Act provided billions in subsidies and tax credits for domestic semiconductor, EV battery, and clean energy manufacturing. Investment in new fabrication plants surged. Manufacturing employment grew in targeted sectors. The strategy aimed to reduce dependence on foreign supply chains and secure U.S. leadership in emerging technologies.",
      mechanism:
        "Subsidies and tax credits reduce the cost of domestic manufacturing investment. Infrastructure spending improves logistics. Workforce training programs ensure labor availability. The goal is long-term competitive advantage in strategic sectors.",
      helped:
        "Semiconductor and clean energy companies received substantial investment incentives. Communities near new plants gained jobs. The strategy aimed to create a durable competitive position in critical technologies.",
      hurt:
        "Subsidies are expensive and may distort market signals. Other countries view U.S. industrial policy as protectionist, creating trade tensions. The fiscal cost adds to deficit concerns.",
    },
    trump: {
      summary:
        "Relied on deregulation (including environmental and labor rules) and tariffs to protect domestic industry. Results were mixed: some firms benefited from reduced costs, but labor shortages and trade uncertainty affected others. Tariffs protected certain industries but raised input costs for manufacturers dependent on imported materials.",
      mechanism:
        "Deregulation lowers operating costs. Tariffs make imports more expensive, shifting demand to domestic products. The combination aims to make U.S. manufacturing more cost-competitive without direct subsidies.",
      helped:
        "Some protected industries gained market share domestically. Firms in less-regulated sectors saw cost reductions.",
      hurt:
        "Manufacturers dependent on imported inputs faced higher costs. Trade uncertainty discouraged long-term investment. Critics argue the approach sacrifices innovation for short-term protection.",
    },
    evidence: [
      {
        indicator: "Manufacturing Investment",
        biden: "Significant increase, especially in semiconductors and clean energy",
        trump: "Modest growth, affected by trade uncertainty",
      },
      {
        indicator: "Manufacturing Employment",
        biden: "Growth in strategic sectors",
        trump: "Mixed — gains in some sectors, losses in others",
      },
      {
        indicator: "Global Competitiveness",
        biden: "Efforts to lead in emerging technologies",
        trump: "Focus on domestic protection, with risk of global isolation",
      },
    ],
    confidence: { biden: "High", trump: "Medium" },
    unresolved:
      "Whether Biden's industrial investments will produce lasting competitive advantage. Whether tariff protection can achieve meaningful structural change in U.S. manufacturing without reducing overall competitiveness.",
  },
  {
    slug: "regulation-antitrust",
    title: "Regulation & Antitrust",
    summary:
      "Aggressive enforcement to protect competition versus broad deregulation to unleash growth — the tension between market freedom and market fairness.",
    biden: {
      summary:
        "Adopted aggressive antitrust enforcement, particularly in tech and pharma. Appointed officials with strong anti-monopoly stances, issued executive orders promoting competition across industries, and initiated multiple investigations and lawsuits against major technology companies. Also focused on consumer protection and responsible technology regulation.",
      mechanism:
        "Stricter antitrust enforcement deters anti-competitive behavior, potentially leading to lower prices, more choices, and more innovation from smaller competitors. Regulation of emerging technologies aims to mitigate risks while ensuring responsible development.",
      helped:
        "Consumers benefited from increased competition scrutiny. Small businesses and startups faced a more level playing field. Consumer protection standards were strengthened.",
      hurt:
        "Large corporations faced increased regulatory burden and legal challenges. Market uncertainty from aggressive enforcement may have chilled some investment. Some critics argued regulation was premature for emerging technologies.",
    },
    trump: {
      summary:
        "Pursued broad deregulation across all sectors, arguing that reducing government intervention spurs growth and job creation. Adopted a more permissive stance on antitrust, prioritizing market efficiency over active intervention. Proposed eliminating regulations deemed overly burdensome.",
      mechanism:
        "Deregulation reduces compliance costs, freeing resources for investment and expansion. A more permissive antitrust stance allows mergers and acquisitions that, proponents argue, increase efficiency. The market is trusted to self-correct.",
      helped:
        "Large corporations benefited from reduced regulatory burden. Financial firms saw lower compliance costs. M&A activity may increase, creating value for shareholders.",
      hurt:
        "Consumers may face reduced protections. Market concentration could increase, leading to higher prices and less innovation long-term. Environmental and labor standards may be weakened.",
    },
    evidence: [
      {
        indicator: "Antitrust Lawsuits",
        biden: "Significant increase",
        trump: "Decrease",
      },
      {
        indicator: "Market Concentration",
        biden: "Efforts to reduce it",
        trump: "Potential increase",
      },
      {
        indicator: "Consumer Protection",
        biden: "Greater emphasis",
        trump: "Lesser emphasis",
      },
    ],
    confidence: { biden: "High", trump: "High" },
    unresolved:
      "The optimal balance between regulation and market freedom remains the central debate. Long-term effects on market structure, innovation, and consumer welfare under both approaches are uncertain.",
  },
];

export interface Conclusion {
  title: string;
  items: string[];
}

export const conclusions: Conclusion[] = [
  {
    title: "Most Defensible Claims",
    items: [
      "Biden's fiscal stimulus prevented a deeper recession and supported the fastest labor market recovery in decades — but at the cost of the highest inflation in 40 years.",
      "Biden's industrial policy (CHIPS Act, IRA) is generating measurable investment in semiconductors and clean energy, though long-term returns are uncertain.",
      "Trump's tax cuts provided short-term stimulus to businesses and households — but at the cost of trillions added to the national debt.",
      "Both administrations contributed significantly to deficit and debt growth through different mechanisms (spending vs. tax cuts).",
      "Immigration under Biden measurably expanded the labor force and moderated inflation; immigration restrictions under Trump risk labor shortages in key sectors.",
    ],
  },
  {
    title: "Still Contested",
    items: [
      "The exact share of 2022 inflation attributable to Biden's stimulus versus global supply shocks (pandemic, Ukraine war).",
      "Whether Trump's tariffs will achieve meaningful reshoring of manufacturing or primarily act as a consumer tax.",
      "Whether tax cuts primarily benefit the wealthy or generate broad-based growth through investment.",
      "The long-term GDP impact of Biden's public investment versus Trump's deregulation approach.",
      "Whether aggressive antitrust enforcement helps or hinders innovation and competitiveness.",
    ],
  },
  {
    title: "What to Keep in Mind",
    items: [
      "Presidents inherit economic conditions they didn't create. Biden inherited a pandemic economy; Trump (2025) inherited post-pandemic inflation dynamics.",
      "Economic policy operates with significant lags. Many effects of current policies won't be measurable for years.",
      "The Federal Reserve's independent monetary policy is often more consequential for inflation and employment than presidential fiscal policy.",
      "Global events (pandemics, wars, supply chain disruptions) can overwhelm domestic policy choices.",
      "Neither administration has offered a credible plan for long-term fiscal sustainability — the national debt continues to grow under both.",
    ],
  },
];
