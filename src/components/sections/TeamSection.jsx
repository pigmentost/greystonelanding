import Image from 'next/image';
import { team } from '@/data/greystoneData';

export default function TeamSection() {
  return (
    <section id="team" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <h2 className="text-3xl font-semibold tracking-tight text-[#163E30] sm:text-4xl lg:text-5xl">
          Команда
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {team.map((member) => (
            <article key={member.id} className="overflow-hidden rounded-3xl border border-stone-200 bg-white">
              <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
                <Image
                  src="/images/team/anonymous-portrait.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1400px) 315px, (min-width: 1024px) 24vw, 45vw"
                  className="object-cover"
                />
              </div>

              <div className="p-4 sm:p-6">
                <h3 className="text-base font-semibold text-[#163E30] sm:text-xl">
                  {member.name}
                </h3>
                <p className="mt-2 text-sm leading-5 text-stone-600">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
