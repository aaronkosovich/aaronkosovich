const projects = [
  { title: "Bridges", link: "https://www.bmd.com.au/bmd-delivers-new-bridge-over-the-ellen-brook-in-australias-west/" },
  { title: "Consumers", link: "https://urbis.com.au/insights-news/urbis-peer-group-shopping-centre-benchmarks/" },
  { title: "Energy", link: "https://www.ria.wa.gov.au/projects-and-developments/significant-projects/renewable-energy-and-electrical-infrastructure-upgrades#:~:text=The%20Renewable%20Energy%20and%20Electrical,the%20need%20for%20sustainable%20infrastructure." },
  { title: "Environment", link: "https://www.peel.wa.gov.au/wp-content/uploads/2023/05/P0043213-Economic-Evaluation-of-Peel-Harvey-Waterways-Final-Report.pdf" },
  { title: "Highways", link: "https://dipl.nt.gov.au/projects/central-arnhem-road-upgrades" },
  { title: "Industrial", link: "https://www.wa.gov.au/government/media-statements/Cook-Labor-Government/Plan-set-to-move-concrete-batching-plants-from-East-Perth-20240627" },
  { title: "Policy", link: "https://www.asbestossafety.gov.au/sites/default/files/documents/2023-11/ANSP%20Phase%203%20Development%20-%20Evaluation%20-%20Final%20Report_0.pdf" },
  { title: "Precincts", link: "https://urbis.com.au/projects/toga-central/" },
  { title: "Rail", link: "https://www.aurecongroup.com/projects/transport/bellevue-railcar-assembly-facility" },
  { title: "Reconciliation", link: "https://aiatsis.gov.au/sites/default/files/2022-07/aiatsis-ngurra-cultural-precinct-nrp-fact-sheeta4web.pdf" },
  { title: "Recreation", link: "https://urbis.com.au/projects/cloverton-regional-community-and-sporting-infrastructure-needs-assessment/" },
  { title: "Regions", link: "https://www.surfcoast.vic.gov.au/About-us/News-and-media/Latest-news/Measuring-a-more-sustainable-and-prosperous-Surf-Coast-economy" },
  { title: "Safety", link: "https://www.mainroads.wa.gov.au/regional-road-safety-upgrades/" },
  { title: "Stadiums", link: "https://www.reddit.com/r/AFL/comments/1dfi9ee/manuka_upgrade_budget_plan_for_new_facilities_at/" },
  { title: "Storage", link: "https://www.wagnercorporation.com.au/overview/media/open-for-business-toowoomba-wellcamp-trade-distribution-centre/" },
  { title: "Universities", link: "https://www.unimelb.edu.au/master-planning" },
];

export default function Projects() {
  const sortedProjects = projects.sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div>
      <main className="flex flex-col items-left justify-left h-screen bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-600">Projects</h1>
        <br />
        <p className="mt-4 text-lg">
          I've programmed economic models for a lot of different projects and areas.
        </p>
        <br />
        {sortedProjects.map((project, index) => (
          <div key={index}>
            <a href={project.link} target="_blank" className="text-blue-500 underline">
              <u>{project.title}</u>
            </a>
            <br />
          </div>
        ))}
      </main>
    </div>
  );
}
