import { Navbar, Footer } from "@/components";
import Link from "next/link";
import { JsonLd } from "@/lib/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schemas";
import "../legal/legal.css";

export const metadata = {
  title: "Privacy Policy - Beautcia",
  description: "Beautcia Privacy Policy - How we collect, manage and protect your personal data.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Privacy Policy", url: "/privacy-policy" },
        ])}
      />
      <Navbar />
      <main className="legal-page">
        <div className="legal-container">
          <Link href="/" className="legal-back-link">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="16" height="16">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12H5m0 0l6.75 6.75M5 12l6.75-6.75" />
            </svg>
            Back to Home
          </Link>

          <div className="legal-header">
            <h1 className="legal-title">Privacy Policy</h1>
            <p className="legal-updated">Last updated: May 1, 2026</p>
          </div>

          <div className="legal-content">
            <section className="legal-section">
              <h2 className="legal-section-title">Introduction</h2>
              <p className="legal-text">
                At Beautcia Services Limited (referred to as &quot;Beautcia&quot;, &quot;we&quot;, &quot;us&quot; and &quot;our&quot;), we are committed to protecting the privacy of our users. If you are in Nigeria, we are the data controller, unless otherwise stated. Please read the following privacy notice that explains how we collect, manage and protect your personal data.
              </p>
              <p className="legal-text">
                This is the Privacy Notice for the website www.beautcia.com, and all Beautcia affiliate sites (&quot;Sites&quot;), or our applications (&quot;Apps&quot;) (together &quot;Services&quot;).
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Contacting Us</h2>
              <p className="legal-text">
                If you have any questions, comments and requests regarding this Notice you can get in touch with us via our Contact Us page, or via email at{" "}
                <a href="mailto:support@beautcia.com" className="legal-link">support@beautcia.com</a>.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">What Information Do We Collect & How Do We Use It?</h2>
              <p className="legal-text">This Notice will apply to you if:</p>
              <ul className="legal-list">
                <li>You visit and browse our Sites and Apps.</li>
                <li>You order products from or book appointments with our Vendors through us (we&apos;ll refer to you as a &quot;Client&quot;).</li>
                <li>You are self-employed and/or you work for a business on the Beautcia platform (we&apos;ll refer to you and/or the business as a &quot;Vendor&quot;).</li>
              </ul>
              <p className="legal-text">
                We will only use the information we collect about you if there is a reason for doing so, and if that reason is permitted under data protection law.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">If You Visit Our Services</h2>
              <p className="legal-text">
                We use your information to provide you with our Services. If you visit any of our Services, whether you&apos;re just browsing or you have an account, we will automatically collect information from you each time you use our Sites. This includes technical information, information about your visit and (if you opt-in) location data.
              </p>
              <p className="legal-text">
                <strong>Technical information</strong> may include the phone number, Internet Protocol (IP) address, login information, browser type and version, browser plug-in types and versions, device IDs, social log-in ID/email address, time zone setting, operating system and platform, hardware version, device settings, file & software names and types, battery & signal strength, information relating to your mobile operator or Internet Service Provider (ISP).
              </p>
              <p className="legal-text">
                <strong>Information about your visit</strong> may include the full URL clickstream to, through and from our Site (including date and time), pages and services you viewed or searched for, demographic information, page response times, download errors, length of visits to certain pages, page interaction information, and methods used to browse away from the page.
              </p>
              <p className="legal-text">
                <strong>Location data</strong> includes country location (based on your full or partial IP address and/or Google Analytics information) which we use to provide location services, deliver content, advertising or other services that are dependent on knowing where you are.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">If You Contact or Engage With Us</h2>
              <p className="legal-text">
                If you contact or engage with us, we will collect your contact information, and the other communications information you provide. Contact information includes email address, first and last name, phone number(s), and social media handle.
              </p>
              <p className="legal-text">
                We use this contact and communications information to contact you if you have asked us to, provide you with information about our Services, put you in touch with Partners, and provide technical and other service updates.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">If You Use Our Services to Book an Appointment</h2>
              <p className="legal-text">When you create a Beautcia account, we may collect your:</p>
              <ul className="legal-list">
                <li>First and last name</li>
                <li>Date of birth</li>
                <li>Gender</li>
                <li>Email address</li>
                <li>Address</li>
                <li>Mobile phone number(s)</li>
                <li>Your photo, if uploaded (optional)</li>
              </ul>
              <p className="legal-text">
                We use this account and related information to manage your account, provide customer support, enable you to contact and make bookings with our Vendors, process payments, and provide you with a personalised experience.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">If You Work for a Vendor</h2>
              <p className="legal-text">
                If you work for our Vendor (e.g. as an employee, contractor, or worker), we may collect contact and company information from you including name, role title, company name, email address, contact number, log-in details, and KYC and ID verification results.
              </p>
              <p className="legal-text">
                We use this contact and company information to manage the Vendor&apos;s account, provide support, enable the use of our business tools, manage transactions and payments, and manage marketing promotions.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Who Do We Share Your Information With?</h2>
              <p className="legal-text">We may share your information with:</p>
              <ul className="legal-list">
                <li>Our Vendors if you have asked us to (for example, if you want to connect with, order from or make a booking with one of our Vendors)</li>
                <li>Any member of our company group</li>
                <li>Our service providers and organisations who process your personal data on our behalf</li>
                <li>Our digital marketing partners</li>
                <li>Our auditors, legal advisers and other professional advisers</li>
                <li>Law enforcement agencies, regulators, or other similar government bodies if required</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Where Do We Store Your Information?</h2>
              <p className="legal-text">
                Beautcia operates for now in Nigeria and will expand globally. We may transfer your personal information outside Nigeria in order to store it, enable us to provide our Services, facilitate the operation of our businesses, or where we are legally required to do so. We will put legal protections in place to safeguard personal data transfers in compliance with data protection laws.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">How Do We Protect Your Information?</h2>
              <p className="legal-text">
                All information you provide to us is securely stored. Our website uses secure end-to-end encryption to protect your information. All connections into our platform are secured using industry standard security and encryption. All data we capture is stored in secured databases and data storage systems with strict access limitations.
              </p>
              <p className="legal-text">
                Unfortunately, the transmission of information via the internet is not completely secure. We do our best to protect your personal information, but we cannot guarantee the security of your data transmitted to us. Any transmission is at your own risk.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Payment Processing</h2>
              <p className="legal-text">
                Payments made on our Services are made through our payment gateway provider i.e. Paystack. You will be providing credit or debit card information directly to our gateway provider which operates a secure server to process payment details. Beautcia can view pseudonymized cardholder and card details including card brand, card holder name, card&apos;s last four digits, and card expiry month and expiry year.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">How Long Is Your Information Kept For?</h2>
              <p className="legal-text">We will generally process personal information:</p>
              <ul className="legal-list">
                <li>For as long as it is necessary for the purpose(s) for which it was originally collected</li>
                <li>For up to six years after that to identify any issues and resolve any legal proceedings</li>
              </ul>
              <p className="legal-text">
                We may retain your personal data for a longer period in the event of a complaint or legal proceedings. We may keep aggregated, anonymised or pseudonymized data for longer periods.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">What Rights Do You Have?</h2>
              <p className="legal-text">In certain circumstances, you have the following rights:</p>
              <ul className="legal-list">
                <li>To be provided with a copy of your personal information held by us</li>
                <li>To request the correction or deletion of your personal information</li>
                <li>To request that we restrict the processing of your personal information</li>
                <li>To object to the further processing of your personal information, including the right to object to marketing</li>
                <li>To request that your provided personal data be moved to a third party</li>
                <li>To withdraw consent</li>
              </ul>
              <p className="legal-text">
                If you wish to exercise any of these rights, you can contact us at{" "}
                <a href="mailto:support@beautcia.com" className="legal-link">support@beautcia.com</a>.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Updating This Privacy Notice</h2>
              <p className="legal-text">
                We may update this Notice from time to time and will post any changes on this page. If we make any substantive changes, we will notify you through email, or website pop-ups within our Site.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
