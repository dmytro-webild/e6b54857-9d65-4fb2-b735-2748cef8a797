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
import { Palette, Image, Brush, Sparkles, Award, Users, Heart, TrendingUp } from 'lucide-react';

export default function WallRefreshBundlePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="large"
      background="none"
      cardStyle="glass-depth"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Bundles", id: "bundles" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Wall Refresh"
          bottomLeftText="Curated Art Bundles"
          bottomRightText="hello@wallrefresh.studio"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDualMedia
          title="Transform Your Space with Curated Art Bundles"
          description="Discover perfectly curated collections of custom art paintings designed for homeowners and businesses. Choose 3, 5, or 10 pieces that reflect your style and elevate your environment."
          background={{ variant: "plain" }}
          tag="Minimal & Modern Design"
          tagIcon={Palette}
          tagAnimation="slide-up"
          buttons={[
            { text: "Explore Bundles", href: "#bundles" },
            { text: "Learn More", href: "#about" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-wallpaper-textured-acrylic-paint-with-mixed-colors_53876-134379.jpg?_wi=1",              imageAlt: "Colorful abstract wall art"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/workplace-with-laptop_23-2147651756.jpg",              imageAlt: "Modern interior with art"
            }
          ]}
          mediaAnimation="slide-up"
          rating={5}
          ratingText="Trusted by Homeowners & Businesses"
          ariaLabel="Hero section for Wall Refresh art bundles"
        />
      </div>

      <div id="bundles" data-section="bundles">
        <ProductCardFour
          title="Art Bundle Collections"
          description="Choose the perfect bundle size for your space. Each curated collection is designed to work harmoniously together."
          tag="Three Sizes"
          tagIcon={Image}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="blur-reveal"
          carouselMode="buttons"
          products={[
            {
              id: "1",              name: "Starter Bundle",              price: "$899",              variant: "3 Premium Paintings · Curated Set",              imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-wallpaper-textured-acrylic-paint-with-mixed-colors_53876-134379.jpg?_wi=2",              imageAlt: "Starter bundle with 3 paintings"
            },
            {
              id: "2",              name: "Professional Bundle",              price: "$1,499",              variant: "5 Premium Paintings · Designer Curated",              imageSrc: "http://img.b2bpic.net/free-photo/poster-woman-with-flower-her-eye_23-2151903272.jpg",              imageAlt: "Professional bundle with 5 paintings"
            },
            {
              id: "3",              name: "Gallery Collection",              price: "$2,299",              variant: "10 Premium Paintings · Full Gallery Set",              imageSrc: "http://img.b2bpic.net/free-photo/male-artist-showing-his-painting-female-client-interested-buying-some-artwork-from-exihibiton-art-gallery_662251-355.jpg",              imageAlt: "Gallery collection with 10 paintings"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Why Choose Wall Refresh?"
          description={[
            "Wall Refresh Bundle delivers carefully curated collections of custom art paintings designed for modern spaces. Each bundle is thoughtfully assembled to create visual harmony and aesthetic impact.",            "Our approach combines contemporary design principles with artistic excellence, ensuring every piece complements your environment. Whether for a home, office, or commercial space, we create collections that inspire and elevate.",            "From concept to delivery, our process prioritizes quality, personalization, and your satisfaction. We work with emerging and established artists to bring you authentic, meaningful art that transforms your walls."
          ]}
          buttons={[
            { text: "See Our Process", href: "#" },
            { text: "Get Started", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          showBorder={false}
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyFive
          title="What's Included in Every Bundle"
          description="Each Wall Refresh Bundle is carefully designed with attention to detail and quality craftsmanship."
          tag="Premium Features"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          features={[
            {
              title: "Custom Curated Selection",              description: "Each painting is hand-selected to complement your space and create a cohesive visual narrative across your walls.",              icon: Brush,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/portrait-professional-female-artist-painting-canvas_273443-457.jpg?_wi=1",                  imageAlt: "Artist selecting paintings"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/unrecognisable-woman-arranging-fabric_23-2148372144.jpg?_wi=1",                  imageAlt: "Artistic curation process"
                }
              ]
            },
            {
              title: "Professional Design Guidance",              description: "Our team provides consultation on placement, lighting, and styling to maximize the impact of your art collection.",              icon: Palette,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/unrecognisable-woman-arranging-fabric_23-2148372144.jpg?_wi=2",                  imageAlt: "Design guidance session"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/portrait-professional-female-artist-painting-canvas_273443-457.jpg?_wi=2",                  imageAlt: "Professional consultation"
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
          title="Wall Refresh By The Numbers"
          description="Our impact through authentic customer satisfaction and artistic excellence."
          tag="Our Success"
          tagIcon={Award}
          tagAnimation="slide-up"
          metrics={[
            { id: "1", icon: Users, title: "Happy Customers", value: "2,500+" },
            { id: "2", icon: TrendingUp, title: "Art Pieces Placed", value: "8,000+" },
            { id: "3", icon: Heart, title: "5-Star Reviews", value: "98%" },
            { id: "4", icon: Sparkles, title: "Bundle Styles", value: "50+" }
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardOne
          title="Customer Stories & Reviews"
          description="Hear from homeowners and businesses who transformed their spaces with Wall Refresh."
          tag="Real Feedback"
          tagIcon={Heart}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "Jennifer Martinez",              role: "Homeowner",              company: "San Francisco, CA",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",              imageAlt: "Jennifer Martinez"
            },
            {
              id: "2",              name: "Michael Chen",              role: "Office Manager",              company: "Tech Startup",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/professional-tattooer-prepearing-doing-tattoo-by-tattoo-machine-spending-time-modern-tattoo-studio_574295-665.jpg",              imageAlt: "Michael Chen"
            },
            {
              id: "3",              name: "Sarah Williams",              role: "Interior Designer",              company: "Williams Design Studio",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg",              imageAlt: "Sarah Williams"
            },
            {
              id: "4",              name: "David Thompson",              role: "Restaurant Owner",              company: "Modern Bistro",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg?_wi=2",              imageAlt: "David Thompson"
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
          text="Ready to refresh your walls with curated art? Explore our bundles and transform your space today."
          animationType="entrance-slide"
          buttons={[
            { text: "Start Your Bundle", href: "#" },
            { text: "Schedule Consultation", href: "#" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Wall Refresh"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Terms & Conditions", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}
