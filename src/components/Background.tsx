export default function Background() {
  return (
    <div className="fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-[#050814]" />
      <div className="absolute -top-56 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="absolute top-24 right-[-180px] h-[520px] w-[520px] rounded-full bg-cyan-400/12 blur-3xl" />
      <div className="absolute bottom-[-220px] left-[-200px] h-[620px] w-[620px] rounded-full bg-indigo-500/14 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.10),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(34,211,238,0.08),transparent_60%)]" />
    </div>
  );
}