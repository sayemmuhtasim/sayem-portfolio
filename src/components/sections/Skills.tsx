import GlassCard from "@/components/ui/GlassCard";

const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Web Development",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript (basic)",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js (basic)",
      "REST API (basic)",
      "Git & GitHub",
    ],
  },
  {
    title: "Networking (CCNA / MikroTik)",
    items: [
      "Data Communication Systems I & II",
      "CCNA Fundamentals",
      "MikroTik Fundamentals",
      "Routing",
      "Switching",
      "Subnetting",
      "VLAN (basic)",
      "IP Addressing",
      "NAT (basic)",
      "Troubleshooting",
    ],
  },
  {
    title: "ISP / Fiber (OLT / ONU)",
    items: ["OLT Basics", "ONU Basics", "Fiber Concepts", "Basic Support & Troubleshooting"],
  },
  {
    title: "Windows Server (2016/2019)",
    items: [
      "Windows Server Installation",
      "Active Directory Domain Services (AD DS)",
      "Domain Join",
      "DNS",
      "DHCP",
      "Group Policy (GPO)",
      "Organizational Units (OU)",
      "User & Group Management",
      "File Sharing (SMB)",
      "Basic Security & Permissions",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mt-10 scroll-mt-24">
      <GlassCard className="p-6 md:p-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-semibold">Skills</h2>
          <p className="text-sm text-white/60">What I work with</p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
            >
              <p className="text-sm font-semibold text-white/90">{group.title}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-2xl border border-white/10 bg-blue-500/10 px-3 py-1.5 text-xs text-white/80 backdrop-blur-md hover:bg-blue-500/15 transition"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}