import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about the Blackburn Foundation, our mission, history, and the dedicated team working to make a difference in our community.',
};

const teamMembers = [
  {
    name: 'Sarah Johnson',
    role: 'Executive Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face',
    bio: 'Sarah has led the foundation for over 10 years, bringing her passion for community service and nonprofit management expertise.',
  },
  {
    name: 'Michael Chen',
    role: 'Director of Programs',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
    bio: 'Michael oversees all foundation programs, ensuring they meet community needs and achieve measurable impact.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Community Outreach Manager',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
    bio: 'Emily builds partnerships with local organizations and coordinates volunteer programs throughout the community.',
  },
  {
    name: 'David Martinez',
    role: 'Development Director',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
    bio: 'David leads fundraising efforts and donor relations, helping secure resources for the foundation\'s programs.',
  },
];

const values = [
  {
    title: 'Compassion',
    description: 'We approach every interaction with empathy and understanding, recognizing the dignity of every person we serve.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Integrity',
    description: 'We operate with transparency and honesty, ensuring that every donation and effort is used effectively and ethically.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Community',
    description: 'We believe in the power of people coming together. Our strength lies in the connections we build and nurture.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Excellence',
    description: 'We strive for the highest standards in everything we do, continuously improving our programs and services.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        description="Discover our story, mission, and the dedicated team working to make a difference in our community."
      />

      {/* Mission Section */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="mb-6">Our Mission</h2>
              <p className="text-lg text-neutral-600 mb-6">
                The Blackburn Foundation is dedicated to creating lasting positive change in our community through education, outreach, and support programs. We believe that every person deserves the opportunity to reach their full potential.
              </p>
              <p className="text-lg text-neutral-600 mb-6">
                Founded in 1998, our organization has grown from a small group of dedicated volunteers to a thriving foundation that has touched thousands of lives. We work tirelessly to remove barriers and create pathways to success for individuals and families in need.
              </p>
              <p className="text-lg text-neutral-600">
                Our approach is holistic—we don&apos;t just address immediate needs, but work to build long-term solutions that empower people to thrive independently. Through partnerships with local organizations, businesses, and government agencies, we maximize our impact and reach.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square relative rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=600&fit=crop"
                  alt="Team meeting at Blackburn Foundation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary-100 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section id="values" className="section-padding bg-neutral-50">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="mb-4">Our Values</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape our approach to serving the community.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-xl p-8 shadow-sm border border-neutral-100">
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-neutral-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="section-padding">
        <div className="container-narrow">
          <h2 className="text-center mb-12">Our History</h2>
          <div className="space-y-12">
            <div className="flex gap-8">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-primary-600">1998</span>
              </div>
              <div className="flex-grow border-l-2 border-primary-200 pl-8 pb-8">
                <h3 className="text-xl font-bold mb-2">Foundation Established</h3>
                <p className="text-neutral-600">
                  The Blackburn Foundation was established by a group of community leaders who saw a need for coordinated support services in the area.
                </p>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-primary-600">2005</span>
              </div>
              <div className="flex-grow border-l-2 border-primary-200 pl-8 pb-8">
                <h3 className="text-xl font-bold mb-2">Scholarship Program Launched</h3>
                <p className="text-neutral-600">
                  We launched our first scholarship program, providing financial assistance to local students pursuing higher education.
                </p>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-primary-600">2012</span>
              </div>
              <div className="flex-grow border-l-2 border-primary-200 pl-8 pb-8">
                <h3 className="text-xl font-bold mb-2">Youth Mentorship Initiative</h3>
                <p className="text-neutral-600">
                  The youth mentorship program was introduced, pairing young people with experienced community members for guidance and support.
                </p>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-primary-600">2020</span>
              </div>
              <div className="flex-grow border-l-2 border-primary-200 pl-8 pb-8">
                <h3 className="text-xl font-bold mb-2">Pandemic Response</h3>
                <p className="text-neutral-600">
                  We rapidly expanded our services to meet the increased needs of our community during the COVID-19 pandemic.
                </p>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-primary-600">2024</span>
              </div>
              <div className="flex-grow border-l-2 border-primary-200 pl-8">
                <h3 className="text-xl font-bold mb-2">New Community Center</h3>
                <p className="text-neutral-600">
                  Opening our new community center, providing a central hub for education, support services, and community gatherings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="section-padding bg-neutral-50">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="mb-4">Our Team</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Meet the dedicated professionals who lead our foundation and work tirelessly to serve our community.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-white rounded-xl overflow-hidden shadow-sm border border-neutral-100">
                <div className="aspect-square relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-primary-600 text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-neutral-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-700 text-white">
        <div className="container-narrow text-center">
          <h2 className="text-white mb-6">Join Our Mission</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Whether through volunteering, donating, or spreading the word, there are many ways to support our work and make a difference.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary bg-white text-primary-700 hover:bg-primary-50">
              Get Involved
            </Link>
            <Link href="/blog" className="btn-outline border-white text-white hover:bg-white hover:text-primary-700">
              Read Our Stories
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
