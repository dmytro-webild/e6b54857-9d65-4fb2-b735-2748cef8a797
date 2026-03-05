"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactText from '@/components/sections/contact/ContactText';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Palette, Image, Brush, Eye, Award, Users, Globe, Zap, Heart } from 'lucide-react';

export default function ArtStudioPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="large"
      background="fluid"
      cardStyle="layered-gradient"
      primaryButtonStyle="flat"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Gallery", id: "gallery" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Contact", id: "contact" },
            { name: "Commission", id: "commission" }
          ]}
          brandName="Art by J"
          bottomLeftText="Contemporary Artist"
          bottomRightText="hello@artbyj.studio"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDualMedia
          title="Timeless Art, Contemporary Vision"
          description="Discover captivating original artworks and bespoke commissions that transform spaces and inspire souls. Each piece tells a story through color, form, and emotion."
          background={{ variant: "plain" }}
          tag="Contemporary Artist"
          tagIcon={Palette}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Gallery", href: "#gallery" },
            { text: "Commission Work", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/painter-searching-fine-art-inspiration-online-her-art-craft-atelier_482257-112932.jpg",              imageAlt: "Artist studio workspace"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/workplace-with-laptop_23-2147651756.jpg",              imageAlt: "Creative art installation"
            }
          ]}
          mediaAnimation="slide-up"
          rating={5}
          ratingText="Trusted by Collectors Worldwide"
          ariaLabel="Hero section showcasing artist portfolio"
        />
      </div>

      <div id="gallery" data-section="gallery">
        <ProductCardFour
          title="Featured Artworks"
          description="Explore my latest collection of contemporary pieces, each crafted with intention and passion."
          tag="Gallery"
          tagIcon={Image}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="two-columns-alternating-heights"
          animationType="blur-reveal"
          carouselMode="buttons"
          products={[
            {
              id: "1",              name: "Ethereal Horizons",              price: "$2,500",              variant: "Acrylic on Canvas · 48x36\"",              imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-wallpaper-textured-acrylic-paint-with-mixed-colors_53876-134379.jpg",              imageAlt: "Ethereal Horizons artwork"
            },
            {
              id: "2",              name: "Urban Dreamscape",              price: "$3,200",              variant: "Mixed Media · 60x40\"",              imageSrc: "http://img.b2bpic.net/free-photo/poster-woman-with-flower-her-eye_23-2151903272.jpg",              imageAlt: "Urban Dreamscape mixed media"
            },
            {
              id: "3",              name: "Chromatic Reflection",              price: "$1,800",              variant: "Oil on Canvas · 36x24\"",              imageSrc: "http://img.b2bpic.net/free-photo/male-artist-showing-his-painting-female-client-interested-buying-some-artwork-from-exihibiton-art-gallery_662251-355.jpg",              imageAlt: "Chromatic Reflection painting"
            },
            {
              id: "4",              name: "Sculptural Forms",              price: "$2,800",              variant: "Bronze Sculpture · 28\" Height",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-roman-figure-carving_23-2149413142.jpg",              imageAlt: "Sculptural Forms bronze piece"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About J"
          description={[
            "With over a decade of artistic practice, I've developed a unique visual language that bridges abstraction and emotion. My work explores the intersection of color theory, dimensional form, and human perception.",            "Driven by curiosity and a passion for innovation, I create pieces that invite viewers into immersive visual experiences. Whether through painting, sculpture, or mixed media, each artwork reflects a deliberate exploration of contemporary aesthetics.",            "I'm passionate about connecting with collectors, collaborators, and art enthusiasts who share a vision for transformative creative expression."
          ]}
          buttons={[
            { text: "View CV", href: "#" },
            { text: "Get in Touch", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          showBorder={true}
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyFive
          title="Services & Offerings"
          description="From custom commissions to collaborative projects, I offer tailored artistic solutions for collectors, businesses, and creative partners."
          tag="What I Offer"
          tagIcon={Brush}
          tagAnimation="slide-up"
          features={[
            {
              title: "Custom Commissions",              description: "Create bespoke artworks tailored to your vision, space, and story. Collaborative process from concept to completion.",              icon: Brush,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/portrait-professional-female-artist-painting-canvas_273443-457.jpg?_wi=1",                  imageAlt: "Custom commission artwork"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/unrecognisable-woman-arranging-fabric_23-2148372144.jpg?_wi=1",                  imageAlt: "Commission design process"
                }
              ]
            },
            {
              title: "Art Direction & Consultation",              description: "Professional guidance for art collection curation, interior design integration, and gallery exhibitions.",              icon: Eye,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/unrecognisable-woman-arranging-fabric_23-2148372144.jpg?_wi=2",                  imageAlt: "Art direction consultation"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/portrait-professional-female-artist-painting-canvas_273443-457.jpg?_wi=2",                  imageAlt: "Gallery curation work"
                }
              ]
            }
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Career Highlights"
          description="A testament to dedication, impact, and artistic growth across exhibitions, commissions, and collaborations."
          tag="By the Numbers"
          tagIcon={Award}
          tagAnimation="slide-up"
          metrics={[
            { id: "1", icon: Award, title: "Exhibitions", value: "40+" },
            { id: "2", icon: Users, title: "Collectors", value: "500+" },
            { id: "3", icon: Globe, title: "Countries", value: "25+" },
            { id: "4", icon: Zap, title: "Commissions", value: "200+" }
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Collector Stories"
          description="Hear from those who've brought our art into their lives and spaces."
          tag="Testimonials"
          tagIcon={Heart}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "Sarah Mitchell",              role: "Gallery Owner",              company: "Modern Spaces Gallery",              rating: 5,              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",              imageAlt: "Sarah Mitchell"
            },
            {
              id: "2",              name: "David Chen",              role: "Corporate Curator",              company: "TechVision Inc",              rating: 5,              imageSrc: "http://img.b2bpic.net/free-photo/professional-tattooer-prepearing-doing-tattoo-by-tattoo-machine-spending-time-modern-tattoo-studio_574295-665.jpg",              imageAlt: "David Chen"
            },
            {
              id: "3",              name: "Emma Rodriguez",              role: "Private Collector",              company: "Contemporary Collectors",              rating: 5,              imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg?_wi=1",              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",              name: "James Thompson",              role: "Design Director",              company: "Architectural Digest",              rating: 5,              imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg?_wi=2",              imageAlt: "James Thompson"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to bring transformative art into your collection or space? Let's collaborate and create something extraordinary together."
          animationType="entrance-slide"
          buttons={[
            { text: "Book Your Commission Consultation", href: "#" },
            { text: "Schedule Consultation", href: "#" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Art by J"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Terms & Conditions", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}