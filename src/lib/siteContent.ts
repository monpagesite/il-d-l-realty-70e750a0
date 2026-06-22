export interface Property {
  id: string;
  image: string;
  title: string;
  location: string;
  price: string;
  type: 'sale' | 'rent';
  beds?: number;
  baths?: number;
  sqm?: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  credentials: string;
  phone: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface TrustPillar {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const siteContent = {
  businessName: "Ilé Ìdílé Realty",
  tagline: "Find Your Home in Lagos & Ibadan with Agents Who Know Every Neighborhood",
  phone: "080-6789-0124",
  email: "hello@ileidilerealty.com",
  
  hero: {
    badge: "Trusted Property Experts Since 2015",
    headline: "Find Your Home in Lagos & Ibadan with Agents Who Know Every Neighborhood",
    highlightPhrase: "Agents Who Know",
    subtext: "From first-time buyers to seasoned investors, we guide you through every property decision with transparent pricing, verified listings, and expert local knowledge.",
    primaryCTA: "Browse Properties",
    secondaryCTA: "Call 080-6789-0124"
  },
  
  navigation: {
    links: [
      { label: "Properties", href: "#featured-properties" },
      { label: "About", href: "#why-choose-us" },
      { label: "Agents", href: "#meet-the-team" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Contact", href: "#contact" }
    ]
  },
  
  featuredProperties: {
    headline: "Homes & Land Ready for You",
    subtext: "Verified listings across Lagos and Ibadan with transparent pricing",
    properties: [
      {
        id: "1",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
        title: "4-Bedroom Detached Duplex",
        location: "Lekki Phase 1, Lagos",
        price: "₦85,000,000",
        type: "sale" as const,
        beds: 4,
        baths: 5,
        sqm: 450
      },
      {
        id: "2",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
        title: "3-Bedroom Serviced Apartment",
        location: "Victoria Island, Lagos",
        price: "₦3,500,000/year",
        type: "rent" as const,
        beds: 3,
        baths: 4,
        sqm: 280
      },
      {
        id: "3",
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80",
        title: "5-Bedroom Estate Villa",
        location: "Bodija, Ibadan",
        price: "₦62,000,000",
        type: "sale" as const,
        beds: 5,
        baths: 6,
        sqm: 520
      },
      {
        id: "4",
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80",
        title: "2-Bedroom Modern Flat",
        location: "Ikeja GRA, Lagos",
        price: "₦2,200,000/year",
        type: "rent" as const,
        beds: 2,
        baths: 3,
        sqm: 180
      },
      {
        id: "5",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
        title: "6-Bedroom Luxury Mansion",
        location: "Banana Island, Lagos",
        price: "₦450,000,000",
        type: "sale" as const,
        beds: 6,
        baths: 8,
        sqm: 850
      },
      {
        id: "6",
        image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1600&q=80",
        title: "4-Bedroom Terrace House",
        location: "Jericho, Ibadan",
        price: "₦38,000,000",
        type: "sale" as const,
        beds: 4,
        baths: 4,
        sqm: 320
      },
      {
        id: "7",
        image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1600&q=80",
        title: "3-Bedroom Penthouse",
        location: "Ikoyi, Lagos",
        price: "₦6,800,000/year",
        type: "rent" as const,
        beds: 3,
        baths: 4,
        sqm: 340
      },
      {
        id: "8",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
        title: "5-Bedroom Detached Bungalow",
        location: "Bashorun, Ibadan",
        price: "₦45,000,000",
        type: "sale" as const,
        beds: 5,
        baths: 5,
        sqm: 400
      },
      {
        id: "9",
        image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80",
        title: "Studio Apartment",
        location: "Yaba, Lagos",
        price: "₦850,000/year",
        type: "rent" as const,
        beds: 1,
        baths: 1,
        sqm: 65
      }
    ]
  },
  
  whyChooseUs: {
    headline: "Why Lagos & Ibadan Trust Us",
    subtext: "Four pillars that set us apart in the Nigerian property market",
    pillars: [
      {
        id: "1",
        icon: "ShieldCheck",
        title: "Verified Listings Only",
        description: "Every property is personally inspected and documentation verified before we list. No surprises, no fake landlords, no wasted trips."
      },
      {
        id: "2",
        icon: "Users",
        title: "Neighborhood Experts",
        description: "Our agents live in Lagos and Ibadan. We know school zones, transport links, security profiles, and market timing for every neighborhood."
      },
      {
        id: "3",
        icon: "FileText",
        title: "Transparent Pricing",
        description: "Clear breakdowns of all costs—agency fees, legal charges, and deposits—before you commit. We explain every naira you'll spend."
      },
      {
        id: "4",
        icon: "Clock",
        title: "Fast, Personal Service",
        description: "Speak to a real agent within 2 hours during business hours. Property viewings scheduled within 24 hours of your request."
      }
    ]
  },
  
  team: {
    headline: "Meet Your Property Guides",
    subtext: "Licensed professionals with decades of combined experience in Lagos and Ibadan real estate",
    members: [
      {
        id: "1",
        name: "Adebayo Okonkwo",
        role: "Managing Director & Lead Agent",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
        credentials: "15 years experience • NIESV Member • Lagos & Ibadan specialist",
        phone: "080-6789-0124"
      },
      {
        id: "2",
        name: "Chioma Eze",
        role: "Senior Property Consultant",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
        credentials: "10 years experience • Luxury property expert • Victoria Island & Ikoyi focus",
        phone: "080-6789-0125"
      },
      {
        id: "3",
        name: "Tunde Bakare",
        role: "Ibadan Regional Manager",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
        credentials: "12 years experience • Land acquisition specialist • Born and raised in Ibadan",
        phone: "080-6789-0126"
      },
      {
        id: "4",
        name: "Ngozi Afolabi",
        role: "First-Time Buyer Specialist",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
        credentials: "8 years experience • Mortgage liaison • Patient guidance for new buyers",
        phone: "080-6789-0127"
      }
    ]
  },
  
  testimonials: {
    headline: "What Our Clients Say",
    subtext: "Real stories from families we've helped find their perfect property",
    items: [
      {
        id: "1",
        name: "Mrs. Funmi Adeleke",
        role: "Homeowner, Lekki",
        content: "After three frustrating months with other agents showing us overpriced properties, Adebayo found us our dream 4-bedroom in Lekki within two weeks. Every document was verified, and he negotiated ₦3 million off the asking price. We moved in stress-free.",
        rating: 5
      },
      {
        id: "2",
        name: "Mr. David Okoro",
        role: "Property Investor",
        content: "I've bought six rental properties through Ilé Ìdílé over the past four years. Chioma understands ROI, tenant demand, and legal protection. Their post-sale property management referrals have been excellent too.",
        rating: 5
      },
      {
        id: "3",
        name: "Dr. Amaka Nwosu",
        role: "First-Time Buyer, Ibadan",
        content: "As a first-time buyer relocating from Abuja, I was lost. Ngozi walked me through every step—budgeting, mortgage options, neighborhood safety checks, even recommending a reliable lawyer. I felt supported, not pressured.",
        rating: 5
      }
    ]
  },
  
  contact: {
    headline: "Ready to Find Your Property?",
    subtext: "Speak with an agent today—we're here to help",
    phone: "080-6789-0124",
    email: "hello@ileidilerealty.com",
    hours: "Monday – Friday: 8:00 AM – 6:00 PM | Saturday: 9:00 AM – 3:00 PM",
    cta: "Schedule a Consultation",
    officeLocation: "Lagos Office: 42 Admiralty Way, Lekki Phase 1, Lagos | Ibadan Office: 18 Molete Road, Ibadan"
  },
  
  footer: {
    about: "Ilé Ìdílé Realty is a trusted property consultancy serving Lagos and Ibadan since 2015. We specialize in residential sales, rentals, and land acquisition with verified listings and transparent pricing.",
    quickLinks: [
      { label: "Browse Properties", href: "#featured-properties" },
      { label: "Why Choose Us", href: "#why-choose-us" },
      { label: "Meet Our Team", href: "#meet-the-team" },
      { label: "Client Reviews", href: "#testimonials" }
    ],
    socialLinks: [
      { platform: "Facebook", url: "#" },
      { platform: "Instagram", url: "#" },
      { platform: "LinkedIn", url: "#" }
    ]
  }
};
