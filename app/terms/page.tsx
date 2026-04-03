import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for the Blackburn Foundation website.',
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms of Service"
        description="Please read these terms carefully before using our website."
      />

      <section className="section-padding">
        <div className="container-narrow">
          <div className="prose prose-lg prose-neutral max-w-none">
            <p className="lead">
              Last updated: January 2024
            </p>

            <h2>Agreement to Terms</h2>
            <p>
              By accessing and using the Blackburn Foundation website, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.
            </p>

            <h2>Use of Website</h2>
            <p>
              You may use our website for lawful purposes only. You agree not to:
            </p>
            <ul>
              <li>Use the website in any way that violates applicable laws</li>
              <li>Attempt to gain unauthorized access to any part of the website</li>
              <li>Interfere with or disrupt the website or servers</li>
              <li>Transmit any viruses, malware, or harmful code</li>
              <li>Collect or harvest user information without consent</li>
            </ul>

            <h2>Intellectual Property</h2>
            <p>
              The content on this website, including text, graphics, logos, images, and software, is the property of the Blackburn Foundation and is protected by copyright and trademark laws. You may not reproduce, distribute, or create derivative works without our written permission.
            </p>

            <h2>User Contributions</h2>
            <p>
              If you submit content to our website (such as comments or feedback), you grant us a non-exclusive, royalty-free license to use, modify, and display that content. You are responsible for ensuring your contributions do not infringe on third-party rights.
            </p>

            <h2>Donations</h2>
            <p>
              Donations made through our website are final and non-refundable unless otherwise required by law. We will provide tax receipts for eligible donations. The Blackburn Foundation reserves the right to decline any donation.
            </p>

            <h2>Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of these external sites. Visiting these links is at your own risk.
            </p>

            <h2>Disclaimer of Warranties</h2>
            <p>
              The website is provided &quot;as is&quot; without warranties of any kind, either express or implied. We do not warrant that the website will be uninterrupted, error-free, or free of viruses.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, the Blackburn Foundation shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the website.
            </p>

            <h2>Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless the Blackburn Foundation, its officers, directors, employees, and agents from any claims, damages, or expenses arising from your use of the website or violation of these terms.
            </p>

            <h2>Modifications</h2>
            <p>
              We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting. Your continued use of the website constitutes acceptance of the modified terms.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms of Service shall be governed by and construed in accordance with the laws of the jurisdiction in which the Blackburn Foundation is registered, without regard to conflicts of law principles.
            </p>

            <h2>Contact Information</h2>
            <p>
              If you have questions about these Terms of Service, please contact us at:
            </p>
            <p>
              Blackburn Foundation<br />
              123 Foundation Way<br />
              Blackburn, BL1 2AB<br />
              Email: legal@blackburnfoundation.org<br />
              Phone: (555) 123-4567
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
