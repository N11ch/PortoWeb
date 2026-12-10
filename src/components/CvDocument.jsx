import { cvContact, cvData } from '../data/cvData';
import profilePic from '../assets/PP_Kacamata.jpg';

export default function CvDocument({ version = 'ats', lang = 'en' }) {
  const data = cvData[lang] || cvData.en;

  if (version === 'creative') {
    return (
      <article className="w-full max-w-[820px] mx-auto bg-[#fffdf9] text-[#2b2d42] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)] border-2 border-[#2b2d42] font-sans">
        <div className="flex flex-col md:flex-row min-h-[1080px]">
          {/* LEFT SIDEBAR */}
          <aside className="w-full md:w-[33%] bg-[#2b2d42] text-[#f4f1de] p-6 sm:p-7 flex flex-col gap-6 md:border-r-3 md:border-[#1a1c23]">
            {/* Profile Photo */}
            <div className="w-36 h-40 sm:w-40 sm:h-44 mx-auto rounded-xl overflow-hidden border-3 border-[#e07a5f] shadow-[5px_5px_0px_#1a1c23] bg-[#f8f4ee] shrink-0">
              <img
                src={profilePic}
                alt={cvContact.fullName}
                className="w-full h-full object-cover object-[center_15%]"
              />
            </div>

            {/* Contact */}
            <div>
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f2cc8f] pb-1.5 mb-3 border-b border-[#f2cc8f]/35">
                {data.sections.contact}
              </h2>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#81b29a] font-bold">
                    {data.contactLabels.phone}
                  </span>
                  <span className="text-[#f8f4ee]">{cvContact.phone}</span>
                </li>
                <li>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#81b29a] font-bold">
                    {data.contactLabels.email}
                  </span>
                  <a
                    href={`mailto:${cvContact.email}`}
                    className="text-[#f8f4ee] hover:text-[#f2cc8f] underline-offset-2 hover:underline break-all"
                  >
                    {cvContact.email}
                  </a>
                </li>
                <li>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#81b29a] font-bold">
                    {data.contactLabels.portfolio}
                  </span>
                  <a
                    href={cvContact.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#f8f4ee] hover:text-[#f2cc8f] underline-offset-2 hover:underline"
                  >
                    {cvContact.website}
                  </a>
                </li>
                <li>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#81b29a] font-bold">
                    {data.contactLabels.github}
                  </span>
                  <a
                    href={cvContact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#f8f4ee] hover:text-[#f2cc8f] underline-offset-2 hover:underline"
                  >
                    {cvContact.githubLabel}
                  </a>
                </li>
                <li>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#81b29a] font-bold">
                    {data.contactLabels.linkedin}
                  </span>
                  <a
                    href={cvContact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#f8f4ee] hover:text-[#f2cc8f] underline-offset-2 hover:underline"
                  >
                    {cvContact.linkedinLabel}
                  </a>
                </li>
              </ul>
            </div>

            {/* Education */}
            <div>
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f2cc8f] pb-1.5 mb-3 border-b border-[#f2cc8f]/35">
                {data.sections.education}
              </h2>
              <div className="space-y-3.5">
                {data.education.map((edu) => (
                  <div key={edu.schoolShort}>
                    <span className="inline-block font-mono text-[10px] font-bold text-[#2b2d42] bg-[#f2cc8f] px-2 py-0.5 rounded mb-1">
                      {edu.periodShort}
                    </span>
                    <div className="text-xs font-bold text-white leading-snug">
                      {edu.schoolShort}
                    </div>
                    <div className="text-[11px] text-[#d6d9e4] leading-snug mt-0.5">
                      {edu.degreeLines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f2cc8f] pb-1.5 mb-3 border-b border-[#f2cc8f]/35">
                {data.sections.skillsShort}
              </h2>
              <div className="space-y-3">
                {data.skillGroups.map((group) => (
                  <div key={group.shortCategory}>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#81b29a] mb-1.5">
                      {group.shortCategory}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.pills.map((pill) => (
                        <span
                          key={pill}
                          className="text-[10.5px] font-semibold text-[#f8f4ee] bg-[#3a3e54] border border-[#525773] rounded px-2 py-0.5"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN COLUMN */}
          <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between bg-[#fffdf9]">
            <div>
              {/* Hero Banner */}
              <header className="bg-[#f8f4ee] border-2 border-[#2b2d42] rounded-xl p-4 sm:p-5 shadow-[5px_5px_0px_#2b2d42] mb-6">
                <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider bg-[#e07a5f] text-white px-2.5 py-0.5 rounded border border-[#2b2d42] mb-2">
                  {data.creativeRoleTag}
                </span>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#2b2d42] leading-tight">
                  {cvContact.fullName}
                </h1>
                <p className="text-xs sm:text-[13px] font-semibold text-[#555975] mt-1">
                  {data.creativeSub}
                </p>
              </header>

              {/* Summary */}
              <section className="mb-6">
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#81b29a] border border-[#2b2d42] shrink-0" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#2b2d42]">
                    {data.sections.summary}
                  </h2>
                  <span className="flex-1 h-[1.5px] bg-[#e2dacd]" />
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#3d405b] text-justify bg-white border-l-4 border-[#81b29a] px-3.5 py-2.5 rounded-r-lg">
                  {data.creativeSummary}
                </p>
              </section>

              {/* Featured Projects */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#e07a5f] border border-[#2b2d42] shrink-0" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#2b2d42]">
                    {data.sections.featuredProjects}
                  </h2>
                  <span className="flex-1 h-[1.5px] bg-[#e2dacd]" />
                </div>

                <div className="space-y-4">
                  {data.projects.map((proj) => (
                    <div
                      key={proj.title}
                      className="bg-white border-2 border-[#2b2d42] rounded-xl p-4 shadow-[4px_4px_0px_#2b2d42]"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <h3 className="text-sm font-extrabold text-[#2b2d42] leading-snug">
                          {proj.creativeTitle}
                        </h3>
                        <span
                          className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-[#2b2d42] shrink-0 ${
                            proj.badgeType === 'team'
                              ? 'bg-[#81b29a] text-white'
                              : 'bg-[#f2cc8f] text-[#2b2d42]'
                          }`}
                        >
                          {proj.badge}
                        </span>
                      </div>

                      <div className="text-xs font-bold text-[#e07a5f] mb-2">
                        {proj.creativeRole}
                      </div>

                      <ul className="list-disc pl-4 space-y-1.5 text-xs leading-relaxed text-[#3d405b] mb-3">
                        {proj.bullets.map((bullet) => (
                          <li key={bullet} className="text-justify">
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] font-bold text-[#2b2d42] bg-[#f0e9df] border border-[#c8bfb0] rounded px-2 py-0.5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Footer */}
            <footer className="mt-6 pt-3 border-t border-dashed border-[#d3c9ba] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#6b6f8a]">
              <span>
                {data.footerPortfolio}{' '}
                <a
                  href={cvContact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#e07a5f] hover:underline"
                >
                  {cvContact.website}
                </a>
              </span>
              <span>{data.footerEdition}</span>
            </footer>
          </div>
        </div>
      </article>
    );
  }

  // ATS VERSION (Single-column, No Photo, Clean Black-on-White)
  return (
    <article className="w-full max-w-[820px] mx-auto bg-white text-[#111111] rounded-xl sm:rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-slate-300 px-6 py-8 sm:px-12 sm:py-11 font-sans">
      {/* Header (No Photo) */}
      <header className="text-center pb-4 mb-5 border-b-2 border-[#111111]">
        <h1 className="text-2xl sm:text-[26px] font-bold uppercase tracking-wider text-black mb-1">
          {cvContact.fullName}
        </h1>
        <p className="text-xs sm:text-sm font-semibold text-[#222222] mb-2">
          {data.headline}
        </p>
        <div className="text-xs text-[#222222] leading-relaxed flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>{cvContact.phone}</span>
          <span className="text-[#666666]">|</span>
          <a href={`mailto:${cvContact.email}`} className="hover:underline">
            {cvContact.email}
          </a>
          <span className="text-[#666666]">|</span>
          <a
            href={cvContact.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {cvContact.website}
          </a>
          <span className="hidden sm:inline text-[#666666]">|</span>
          <a
            href={cvContact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {cvContact.githubLabel}
          </a>
          <span className="text-[#666666]">|</span>
          <a
            href={cvContact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {cvContact.linkedinShortUrl}
          </a>
        </div>
      </header>

      {/* Summary */}
      <section className="mb-5">
        <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-black border-b border-[#333333] pb-1 mb-2.5">
          {data.sections.summary}
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#1a1a1a] text-justify">
          {data.summary}
        </p>
      </section>

      {/* Education */}
      <section className="mb-5">
        <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-black border-b border-[#333333] pb-1 mb-2.5">
          {data.sections.education}
        </h2>
        <div className="space-y-2.5">
          {data.education.map((edu) => (
            <div key={edu.school}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="text-xs sm:text-[13px] font-bold text-black">
                  {edu.school}
                </div>
                <div className="text-xs font-semibold text-[#222222]">
                  {edu.period}
                </div>
              </div>
              <div className="text-xs sm:text-[12.5px] text-[#222222] mt-0.5">
                {edu.degree}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-5">
        <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-black border-b border-[#333333] pb-1 mb-2.5">
          {data.sections.skills}
        </h2>
        <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#1a1a1a]">
          {data.skillGroups.map((group) => (
            <li key={group.category}>
              <span className="font-bold text-black">{group.category}:</span>{' '}
              {group.items.join(', ')}
            </li>
          ))}
        </ul>
      </section>

      {/* Projects */}
      <section>
        <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-black border-b border-[#333333] pb-1 mb-2.5">
          {data.sections.projects}
        </h2>
        <div className="space-y-4">
          {data.projects.map((proj) => (
            <div key={proj.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xs sm:text-[13.5px] font-bold text-black">
                  {proj.title}
                </h3>
                <span className="text-[11.5px] font-semibold text-[#333333]">
                  {proj.techSummary}
                </span>
              </div>
              <div className="text-xs italic text-[#222222] mt-0.5 mb-1.5">
                {proj.role}
                {proj.repoText && (
                  <>
                    {' | '}
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="not-italic hover:underline"
                    >
                      {proj.repoText}
                    </a>
                  </>
                )}
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px] leading-relaxed text-[#1a1a1a]">
                {proj.bullets.map((bullet) => (
                  <li key={bullet} className="text-justify">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
