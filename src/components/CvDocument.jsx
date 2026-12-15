import { cvContact, cvData } from '../data/cvData';
import profilePic from '../assets/PP_Kacamata.jpg';

export default function CvDocument({ version = 'ats', lang = 'en' }) {
  const data = cvData[lang] || cvData.en;

  if (version === 'creative') {
    return (
      <article className="w-full max-w-[820px] mx-auto bg-white text-[#1f2430] rounded-lg overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.35)] border border-[#e5dfd5] font-sans">
        <div className="h-1.5 w-full bg-[#c85a3f]" />
        <div className="flex flex-col md:flex-row min-h-[1060px]">
          {/* LEFT SIDEBAR — Soft Warm Editorial Tone */}
          <aside className="w-full md:w-[32%] bg-[#f5f1ea] text-[#2a2f3a] p-6 sm:p-8 flex flex-col gap-7 md:border-r md:border-[#e6dfd5]">
            {/* Natural Portrait */}
            <div className="w-36 h-42 sm:w-40 sm:h-46 mx-auto rounded-lg overflow-hidden ring-1 ring-[#d8cfc2] bg-white shrink-0">
              <img
                src={profilePic}
                alt={cvContact.fullName}
                className="w-full h-full object-cover object-[center_15%]"
              />
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c85a3f] pb-2 mb-3 border-b border-[#dfd7ca]">
                {data.sections.contact}
              </h2>
              <ul className="space-y-2.5 text-xs leading-snug">
                <li>
                  <span className="block text-[10px] uppercase tracking-wider text-[#787d8a] font-semibold">
                    {data.contactLabels.phone}
                  </span>
                  <span className="text-[#1f2430] font-medium">{cvContact.phone}</span>
                </li>
                <li>
                  <span className="block text-[10px] uppercase tracking-wider text-[#787d8a] font-semibold">
                    {data.contactLabels.email}
                  </span>
                  <a
                    href={`mailto:${cvContact.email}`}
                    className="text-[#1f2430] font-medium hover:text-[#c85a3f] underline-offset-2 hover:underline break-all"
                  >
                    {cvContact.email}
                  </a>
                </li>
                <li>
                  <span className="block text-[10px] uppercase tracking-wider text-[#787d8a] font-semibold">
                    {data.contactLabels.portfolio}
                  </span>
                  <a
                    href={cvContact.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1f2430] font-medium hover:text-[#c85a3f] underline-offset-2 hover:underline"
                  >
                    {cvContact.website}
                  </a>
                </li>
                <li>
                  <span className="block text-[10px] uppercase tracking-wider text-[#787d8a] font-semibold">
                    {data.contactLabels.github}
                  </span>
                  <a
                    href={cvContact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1f2430] font-medium hover:text-[#c85a3f] underline-offset-2 hover:underline"
                  >
                    {cvContact.githubLabel}
                  </a>
                </li>
                <li>
                  <span className="block text-[10px] uppercase tracking-wider text-[#787d8a] font-semibold">
                    {data.contactLabels.linkedin}
                  </span>
                  <a
                    href={cvContact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1f2430] font-medium hover:text-[#c85a3f] underline-offset-2 hover:underline"
                  >
                    {cvContact.linkedinLabel}
                  </a>
                </li>
              </ul>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c85a3f] pb-2 mb-3 border-b border-[#dfd7ca]">
                {data.sections.education}
              </h2>
              <div className="space-y-4">
                {data.education.map((edu) => (
                  <div key={edu.schoolShort}>
                    <div className="text-[10.5px] font-semibold text-[#787d8a] mb-0.5">
                      {edu.periodShort}
                    </div>
                    <div className="text-xs font-bold text-[#1f2430] leading-snug">
                      {edu.schoolShort}
                    </div>
                    <div className="text-[11.5px] text-[#4c5261] leading-snug mt-0.5">
                      {edu.degreeLines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills — Natural Typographic List (No Pill Boxes) */}
            <div>
              <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c85a3f] pb-2 mb-3 border-b border-[#dfd7ca]">
                {data.sections.skillsShort}
              </h2>
              <div className="space-y-3">
                {data.skillGroups.map((group) => (
                  <div key={group.shortCategory}>
                    <div className="text-[11px] font-bold text-[#1f2430] mb-0.5">
                      {group.shortCategory}
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-[#4c5261]">
                      {group.pills.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN COLUMN — Clean Editorial Typography */}
          <div className="flex-1 p-6 sm:p-9 flex flex-col justify-between bg-white">
            <div>
              {/* Header */}
              <header className="pb-5 mb-6 border-b border-[#e6dfd5]">
                <h1 className="text-3xl sm:text-[32px] font-extrabold tracking-tight text-[#1f2430] leading-tight">
                  {cvContact.fullName}
                </h1>
                <p className="text-xs text-[#646a78] mt-1.5">
                  {data.creativeSub}
                </p>
              </header>

              {/* Summary */}
              <section className="mb-7">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c85a3f] mb-2.5">
                  {data.sections.summary}
                </h2>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#383e4c] text-justify">
                  {data.creativeSummary}
                </p>
              </section>

              {/* Featured Projects — Clean Hairline Dividers, No Boxed Cards */}
              <section>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c85a3f] pb-2 mb-4 border-b border-[#e6dfd5]">
                  {data.sections.featuredProjects}
                </h2>

                <div className="divide-y divide-[#ece6dd]">
                  {data.projects.map((proj, idx) => (
                    <div
                      key={proj.title}
                      className={idx === 0 ? 'pb-5' : 'py-5 last:pb-0'}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-0.5">
                        <h3 className="text-sm font-bold text-[#1f2430] leading-snug">
                          {proj.creativeTitle}
                        </h3>
                        <span className="text-[11px] font-medium text-[#787d8a] shrink-0">
                          {proj.badge}
                        </span>
                      </div>

                      <div className="text-xs font-semibold text-[#c85a3f] mb-2">
                        {proj.creativeRole}
                      </div>

                      <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-[12.5px] leading-relaxed text-[#383e4c] mb-2.5">
                        {proj.bullets.map((bullet) => (
                          <li key={bullet} className="text-justify">
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      <p className="text-[11px] text-[#6d7382] font-mono">
                        {proj.tags.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Footer */}
            <footer className="mt-8 pt-3.5 border-t border-[#ece6dd] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#787d8a]">
              <span>
                {data.footerPortfolio}{' '}
                <a
                  href={cvContact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#c85a3f] hover:underline"
                >
                  {cvContact.website}
                </a>
              </span>
              <span>{cvContact.fullName}</span>
            </footer>
          </div>
        </div>
      </article>
    );
  }

  // ATS VERSION (Single-column, With Photo, Clean Black-on-White)
  return (
    <article className="w-full max-w-[820px] mx-auto bg-white text-[#111111] rounded-xl sm:rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-slate-300 px-6 py-8 sm:px-12 sm:py-11 font-sans">
      {/* Header (With Photo) */}
      <header className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 pb-4 mb-5 border-b-2 border-[#111111]">
        <div className="w-20 h-24 sm:w-[88px] sm:h-[106px] rounded-md overflow-hidden border border-[#cccccc] bg-[#f8f8f8] shrink-0">
          <img
            src={profilePic}
            alt={cvContact.fullName}
            className="w-full h-full object-cover object-[center_15%]"
          />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-2xl sm:text-[26px] font-bold uppercase tracking-wider text-black mb-1.5">
            {cvContact.fullName}
          </h1>
          <div className="text-xs text-[#222222] leading-relaxed flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1">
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
