import GlassCard from "@/components/ui/GlassCard";

export default function About() {
  return (
    <section id="about" className="mt-10 scroll-mt-24">
      <GlassCard className="p-6 md:p-8">
        <h2 className="text-xl font-semibold">About</h2>

        <p className="mt-3 text-sm text-white/75 leading-relaxed">
          I’m Muhtasim Shahriar, a Web Developer with a strong foundation in
          Data Communication Systems. Alongside web development, I work on
          networking and IT infrastructure tasks where I apply CCNA and MikroTik
          concepts such as routing, switching, OLT/ONU support, and real-world
          troubleshooting. I’ve also built and practiced enterprise-style lab
          environments using Windows Server 2016/2019, including installation,
          network configuration, and identity management (AD DS/domain-based
          setups). Through these projects and labs, I’ve developed practical
          skills in building responsive web interfaces, understanding how
          networks operate end-to-end, and managing secure, organized systems
          that can scale in a professional environment.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            "Web Development",
            "CCNA/MikroTik",
            "Routing & Switching",
            "OLT/ONU",
            "Troubleshooting",
            "Windows Server 2016/2019",
            "AD DS / Identity",
          ].map((tag) => (
            <span
              key={tag}
              className="rounded-2xl border border-white/10 bg-blue-500/10 px-3 py-1.5 text-xs text-white/80 backdrop-blur-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}