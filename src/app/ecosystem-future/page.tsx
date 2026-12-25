import type { Metadata } from "next";
import Link from "next/link";

import { EnvironmentDisclosure } from "@/components/EnvironmentDisclosure";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { createPageMetadata } from "@/lib/brand";
import {
  environmentZones,
  hospitalityCommitments,
  optionalTechnologyPrinciples
} from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Future Ecosystem & Community Vision | Epyk Systems",
  description:
    "Epyk Systems' long-term vision is a sustainable, God-centered business that gives back through community access to technology, learning, mentorship, practical support, and genuine hospitality.",
  path: "/ecosystem-future",
  robots: {
    index: false,
    follow: false
  }
});

const communityCommitments = [
  {
    title: "Make technology accessible",
    description:
      "Create opportunities for people who may not have access to equipment, technical education, or a place to experiment. The goal is to offer regular, free, supervised community workshop nights where people can explore software, electronics, robotics, 3D printing, and fabrication."
  },
  {
    title: "Invest in the next generation",
    description:
      "Work toward hands-on learning, mentorship, school invitations, and opportunities for young people to discover and develop their abilities, particularly those who would otherwise face financial or social barriers to participating."
  },
  {
    title: "Strengthen local organizations",
    description:
      "Explore partnerships with schools, nonprofits, churches, and community organizations. As capacity allows, contribute engineering expertise, practical technology, and support that helps these groups carry out their own missions."
  },
  {
    title: "Create a place of belonging",
    description:
      "Welcome people as neighbors, not prospects. The future community space should make room for conversation, collaboration, rest, and genuine hospitality without requiring a purchase or a business relationship."
  }
] as const;

const growthStages = [
  {
    title: "Build a responsible foundation",
    description:
      "Deliver useful technology, serve customers honestly, operate sustainably, and establish the resources and expertise needed to support the mission."
  },
  {
    title: "Create capacity to give back",
    description:
      "As the business becomes self-sustaining, set aside time, tools, expertise, and available resources for community initiatives without compromising responsibilities to employees or customers."
  },
  {
    title: "Serve the community consistently",
    description:
      "Develop repeatable community programs, partnerships, and learning opportunities that can grow at a responsible pace and remain useful over the long term."
  }
] as const;

const secondaryLink =
  "epyk-button epyk-button-secondary inline-flex min-h-12 items-center justify-center border px-5 py-3 text-sm font-semibold text-[#DDE3EA] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030405]";

export default function EcosystemFuturePage() {
  return (
    <>
      <PageHero
        eyebrow="The Future of Epyk"
        title="Build a sustainable business. Open doors for others."
        description="Epyk Systems is being built to do more than create technology. The long-term goal is to become a self-sustaining, community-minded business that uses its resources and abilities to serve God, give back to the community, and create opportunities for people who might otherwise never have them."
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#community-vision"
            className="epyk-button epyk-button-primary inline-flex min-h-12 items-center justify-center border px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FFF]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030405]"
          >
            Explore the Community Vision
          </a>
          <Link href="/ecosystem" className={secondaryLink}>
            Current Ecosystem
          </Link>
        </div>
        <p className="mt-5 text-sm text-[#A7B0BE]">
          This is our long-term vision. The community programs and facility
          are planned for the future, with no fixed opening date or funding
          commitment.
        </p>
      </PageHero>

      <Section className="border-y border-white/10 bg-[#080A0D]/56">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F3C743]">
              A note from the founder
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#F4F7FA] sm:text-4xl">
              Why I&apos;m building this.
            </h2>
          </div>
          <div className="border-l-2 border-[#F3C743]/55 pl-6 sm:pl-8">
            <div className="space-y-5 text-base leading-7 text-[#DDE3EA] sm:text-lg sm:leading-8">
              <p>
                I grew up with limited access to technology and educational
                opportunities. Specialized schools and programs were never an
                option for me. My first piece of tech was a 2008 ASUS ROG
                laptop, and I had to bring it back to life myself before I
                could use it.
              </p>
              <p>
                That&apos;s why Epyk&apos;s tagline is The Edge of Freedom.
                Money is part of the process, not the goal. The goal is
                freedom, and that includes the freedom to learn a skill even
                if you can&apos;t afford the tools to start.
              </p>
              <p className="font-semibold text-[#F4F7FA]">
                I want to give people the chance I didn&apos;t have.
              </p>
            </div>
            <p className="mt-6 text-sm font-semibold text-[#F3C743]">
              Daniel Chernov, Founder
            </p>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Purpose"
        title="Success is not measured by growth alone."
        intro="A successful company should be capable of more than sustaining itself. It should be capable of creating opportunities, strengthening the people around it, and using what it has earned responsibly."
      >
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.86fr] lg:items-stretch">
          <div className="border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <h3 className="text-2xl font-semibold tracking-tight text-[#F4F7FA]">
              Sustainable first. Generous by intention.
            </h3>
            <p className="mt-4 text-base leading-7 text-[#A7B0BE]">
              The commercial work is the foundation that makes this possible.
              By delivering dependable technology, developing expertise, and
              building financial stability, Epyk can create lasting capacity
              to give back rather than make promises it cannot sustain.
            </p>
            <p className="mt-4 text-base leading-7 text-[#A7B0BE]">
              Once the company can reliably support its operations,
              employees, customer commitments, and future needs, the intention
              is to reinvest available resources in people and the surrounding
              community. That may mean time, equipment, knowledge, workspace,
              or direct technical assistance.
            </p>
          </div>

          <div className="flex flex-col justify-center border border-[#F3C743]/24 bg-[#F3C743]/[0.055] p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F3C743]">
              The vision
            </p>
            <p className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-[#F4F7FA] sm:text-3xl">
              Opportunity should not depend on whether someone can afford
              the tools to begin.
            </p>
            <p className="mt-5 text-base leading-7 text-[#A7B0BE]">
              Epyk wants to help remove those barriers and give people the
              freedom to learn, build, discover, and belong.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="community-vision"
        className="border-y border-white/10 bg-[#080A0D]/56"
        eyebrow="Community commitment"
        title="What giving back could look like."
        intro="The focus is on practical opportunities and relationships, especially for people and communities that have limited access to technology or technical resources."
      >
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {communityCommitments.map((commitment) => (
            <article
              key={commitment.title}
              className="border border-white/10 bg-white/[0.03] p-6 sm:p-7"
            >
              <h3 className="text-xl font-semibold tracking-tight text-[#F4F7FA]">
                {commitment.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-[#A7B0BE]">
                {commitment.description}
              </p>
            </article>
          ))}
        </div>
        <article className="mt-5 grid gap-5 border border-[#1D6FFF]/25 bg-[#1D6FFF]/[0.045] p-6 sm:p-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-[#F4F7FA]">
              Open doors, if you want them.
            </h3>
            <p className="mt-3 text-base leading-7 text-[#A7B0BE]">
              A path from curiosity to real opportunity.
            </p>
          </div>
          <div className="space-y-4 text-base leading-7 text-[#DDE3EA]">
            <p>
              For those who discover a passion for technology, Epyk hopes to
              offer pathways beyond the workshop: mentorship, potential
              employment, and introductions to trusted industry partners.
              When someone&apos;s work stands out, we may ask whether they
              would be interested in exploring those opportunities.
            </p>
            <p>
              Participation and referrals are always voluntary. We would
              ask for permission before making any introduction, involve a
              parent or guardian first for anyone under 18, and disclose
              any referral compensation. None of this is a condition of
              access to the workshop or community.
            </p>
          </div>
        </article>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F3C743]">
              God-centered foundation
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#F4F7FA] sm:text-4xl">
              Faith expressed through service.
            </h2>
            <p className="mt-5 text-base leading-7 text-[#A7B0BE] sm:text-lg">
              Epyk is openly Christian. Its approach is guided by the call to
              work wholeheartedly in service to God (Colossians 3:23–24)
              and to treat others with love, honesty, and dignity.
            </p>
          </div>
          <div className="space-y-5 border border-white/10 bg-white/[0.03] p-6 text-base leading-7 text-[#A7B0BE] sm:p-8">
            <p>
              This is not a condition placed on customers, employees, or
              visitors. Community programs are intended to welcome people
              regardless of faith or background. Optional opportunities for
              prayer, Scripture, and fellowship can be offered alongside
              community activities without making participation a requirement
              for access or assistance.
            </p>
            <p>
              The commitment begins now, in the way Epyk conducts business:
              fair treatment, honest work, respect for privacy, and care for
              people. Future programs are an extension of those principles,
              not a substitute for them.
            </p>
          </div>
        </div>
      </Section>

      <Section
        className="border-y border-white/10 bg-[#080A0D]/56"
        eyebrow="How we get there"
        title="Grow with responsibility, then give back with purpose."
        intro="A strong commercial foundation allows the community mission to grow at a pace the company can sustain."
      >
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {growthStages.map((stage) => (
            <article
              key={stage.title}
              className="border-t-2 border-[#1D6FFF]/55 bg-white/[0.03] p-6"
            >
              <h3 className="text-xl font-semibold tracking-tight text-[#F4F7FA]">
                {stage.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-[#A7B0BE]">
                {stage.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="The physical ecosystem"
        title="A home for the mission, not the mission itself."
        intro="The proposed Epyk Environment is one way of bringing this vision to life: a working headquarters, engineering laboratory, workshop, learning space, and welcoming public commons. Its design exists to support people, collaboration, and service."
      >
        <div className="mt-10">
          <EnvironmentDisclosure
            zones={environmentZones}
            optionalTechnologyPrinciples={optionalTechnologyPrinciples}
            hospitalityCommitments={hospitalityCommitments}
          />
        </div>
      </Section>

      <Section className="border-t border-white/10 bg-[#080A0D]/56">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#F4F7FA] sm:text-4xl">
            Success means opening doors for someone else.
          </h2>
          <p className="mt-5 text-base leading-7 text-[#A7B0BE] sm:text-lg">
            I&apos;m building Epyk Systems on the belief that success is worth
            more when it creates opportunities for others. We may not be
            there yet, but everything we build today is intended to bring us
            closer to that future.
          </p>
          <p className="mt-4 text-base leading-7 text-[#A7B0BE] sm:text-lg">
            If this vision resonates with you, I&apos;d love to hear your
            story, your ideas, or how we might work together to open more
            doors.
          </p>
          <p className="mt-5 text-sm font-semibold text-[#F3C743]">
            — Daniel
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact" className={secondaryLink}>
              Let&apos;s Talk
            </Link>
            <Link href="/ecosystem" className={secondaryLink}>
              Explore Today&apos;s Ecosystem
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
