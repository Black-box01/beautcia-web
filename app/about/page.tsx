import { Navbar, Footer } from "@/components";
import Link from "next/link";
import Image from "next/image";
import "./about.css";

export const metadata = {
  title: "About Beautcia - Nigeria's Booking & Payment App for Beauty Professionals",
  description:
    "Beautcia is a booking and payment app built for Nigerian beauty and wellness professionals to help them stop losing income to no-shows and WhatsApp chaos.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="about-page">
        <div className="about-container">
          <Link href="/" className="about-back-link">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="16" height="16">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12H5m0 0l6.75 6.75M5 12l6.75-6.75" />
            </svg>
            Back to Home
          </Link>

          <div className="about-header">
            <div className="about-eyebrow">
              <div className="about-eyebrow-line" />
              <span className="about-eyebrow-text">About Beautcia</span>
              <div className="about-eyebrow-line" />
            </div>
            <h1 className="about-title">About Beautcia</h1>
            <p className="about-subtitle">
              Nigeria&apos;s Booking &amp; Payment App for Beauty Professionals and Wellness Experts
            </p>
          </div>

          <div className="about-image">
            <Image
              src="/beautcia3.jpeg"
              alt="Beautcia beauty professional at work"
              fill
              sizes="(max-width: 800px) 100vw, 800px"
              className="about-image-el"
              priority
            />
          </div>

          <div className="about-content">
            <section className="about-section">
              <p className="about-text">
                Beautcia is a booking and payment app built for Nigerian beauty and wellness professionals — MUAs, tattoo artists, henna artists, barbers, salon owners, nail techs, lash and brow specialists, and more — to help them stop losing income to no-shows and WhatsApp chaos, by letting clients book appointments and pay deposits upfront, automatically.
              </p>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">Our Story: Why We Built Beautcia</h2>
              <p className="about-text">
                Beautcia didn&apos;t start as a business plan. It started with a phone.
              </p>
              <p className="about-text">
                Lucky&apos;s younger sibling is a makeup artist — one of thousands of talented beauty professionals across Nigeria running an entire business through WhatsApp. Watching her, he saw the same thing happen over and over: a fully booked Saturday that fell apart because three clients didn&apos;t show up. Someone promised a deposit they never sent. Hours spent typing the same responses — &quot;Good afternoon, please what time are you free?&quot; — to five different chats, none of them reliable.
              </p>
              <p className="about-text">
                And not just the beauty professionals. He saw the stress of having to find professionals for family members who were visiting from outside the state — and even when they got there, the price changed, because it was just a word-of-mouth promise with no real structure or evidence to secure the customer&apos;s deposit.
              </p>
              <p className="about-text">
                None of that is a personal failure. It&apos;s what happens when a market is forced to run a modern service business on a tool that was never built for booking, payments, or scheduling. WhatsApp, TikTok and Instagram DMs are brilliant for conversation. They were never designed to hold a business together.
              </p>
              <p className="about-text">
                That gap — between the real talent of Nigerian beauty professionals and the informal tools they&apos;re stuck using — is why Beautcia exists.
              </p>
              <div className="about-highlight">
                <p className="about-text">
                  We&apos;re early. We&apos;re not the biggest platform in this space yet, and we won&apos;t pretend otherwise. What we are is close to the problem — built by people with real relationships inside this industry, not outsiders guessing at what beauty professionals need.
                </p>
              </div>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">Who Beautcia Is For</h2>
              <p className="about-text">
                Beautcia serves two groups: beauty and wellness professionals who need reliable booking and payment tools, and their clients who want a simple, trustworthy way to book and pay for appointments.
              </p>
              <h3 className="about-subheading">For beauty professionals</h3>
              <p className="about-text">
                Whether you&apos;re a student-preneur doing makeup on the side, a freelance MUA building a name for yourself, or a salon owner managing a full team, Beautcia gives you a booking calendar, deposit collection, and automatic reminders — so your income doesn&apos;t depend on people keeping their word in a chat thread.
              </p>
              <h3 className="about-subheading">For clients</h3>
              <p className="about-text">
                Booking a beauty appointment shouldn&apos;t mean waiting hours for a WhatsApp reply, or wondering if you&apos;ve actually secured your slot. With Beautcia, you book, you pay your deposit, you get a reminder. Done. No back-and-forth required.
              </p>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">What Makes Beautcia Different?</h2>
              <p className="about-text">
                Beautcia is built specifically for the realities of the Nigerian beauty and wellness market, not adapted from a foreign scheduling tool.
              </p>
              <p className="about-text">
                Most booking software is built for salons in markets where card payments, fixed addresses, and predictable client behavior are the norm. That&apos;s not the reality most Nigerian beauty professionals work in. Deposits are cultural, not optional. Trust is earned client by client. And the &quot;system&quot; most professionals currently use — memory, screenshots, and WhatsApp Business — is held together by sheer discipline.
              </p>
              <p className="about-text">
                We built Beautcia around that reality instead of ignoring it.
              </p>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">Where Is Beautcia Based?</h2>
              <p className="about-text">
                Beautcia is a Nigerian company, built for the Nigerian beauty and wellness market. We are in Port Harcourt, Rivers State, Nigeria.
              </p>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">Our Mission</h2>
              <p className="about-text">
                To give every Nigerian beauty and wellness professional — from the student doing makeup between classes to the salon owner managing a full team — the tools to run their business on their own terms, without losing income to unreliable systems.
              </p>
            </section>

            {/* <div className="about-image">
              <Image
                src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80"
                alt="Beauty professional managing bookings"
                fill
                sizes="(max-width: 800px) 100vw, 800px"
                className="about-image-el"
              />
            </div> */}

            <div className="about-closing">
              <p className="about-closing-text">
                Beautcia — built by people who&apos;ve watched this industry up close, for the professionals who deserve better than a WhatsApp chat as their business system.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
