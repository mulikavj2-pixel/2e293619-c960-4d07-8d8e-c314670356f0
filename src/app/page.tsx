"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import FeatureCardFifteen from '@/components/sections/feature/FeatureCardFifteen';
import AboutPhoneTimeline from '@/components/sections/about/AboutPhoneTimeline';
import TestimonialCardEight from '@/components/sections/testimonial/TestimonialCardEight';
import SocialProofThree from '@/components/sections/socialProof/SocialProofThree';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactText from '@/components/sections/contact/ContactText';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Sparkles, Coffee, Heart, Instagram, Facebook, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="small"
      sizing="largeSizeExtraLargeSpacing"
      background="noise"
      cardStyle="glass-outline"
      primaryButtonStyle="flat"
      secondaryButtonStyle="glass"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="BrewBlend"
          button={{
            text: "Reserve a Table",
            href: "#contact"
          }}
          className="backdrop-blur-sm"
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Your Daily Ritual Starts Here"
          description="Craft your perfect cup at BrewBlend. Premium specialty coffee sourced from the world's best roasters, served in a space where every moment matters."
          kpis={[
            { value: "15+", label: "Specialty Coffee Blends" },
            { value: "4.9★", label: "Customer Satisfaction" },
            { value: "Open Daily", label: "6am - 10pm" }
          ]}
          tag="Premium Coffee Experience"
          tagIcon={Sparkles}
          buttons={[
            { text: "Explore Menu", href: "#features" },
            { text: "Visit Us Today", href: "#contact" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883144687-arg4q6lf.jpg"
          imageAlt="Modern coffee shop with espresso machine"
          imagePosition="right"
          className="py-20"
        />
      </div>
      
      <div id="features" data-section="features">
        <FeatureCardFifteen
          title="Signature Creations"
          description="Discover our carefully curated selection of premium drinks"
          tag="Featured Menu"
          tagIcon={Coffee}
          features={[
            {
              id: "1",
              title: "Espresso Classics",
              description: "Perfectly pulled shots, velvety cappuccinos, and bold americanos",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883147044-xv8n6yl5.jpg",
              imageAlt: "Cappuccino with latte art"
            },
            {
              id: "2",
              title: "Cold Brew Selection",
              description: "Smooth, refreshing cold brews and iced specialty drinks",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883148471-otkerfuu.jpg",
              imageAlt: "Iced coffee with ice cubes"
            },
            {
              id: "3",
              title: "Single Origin Flights",
              description: "Taste three premium single-origin coffees in one tasting",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883149840-vsdwwq6d.jpg",
              imageAlt: "Premium coffee beans selection"
            },
            {
              id: "4",
              title: "Pastry Pairings",
              description: "Freshly baked croissants and pastries made daily",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883151359-ws2h345c.jpg",
              imageAlt: "Coffee shop pastries and croissants"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          buttons={[{ text: "View Full Menu", href: "#" }]}
        />
      </div>
      
      <div id="about" data-section="about">
        <AboutPhoneTimeline
          title="Our Coffee Story"
          description="Founded in 2018, BrewBlend was created with one mission: to bring the finest specialty coffee to our community. We partner directly with ethical coffee farmers, roast in-house, and serve every cup with passion. Each visitor becomes part of our coffee family."
          tag="About BrewBlend"
          tagIcon={Heart}
          textboxLayout="default"
          phoneOne={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883152614-tix2gw5p.jpg",
            imageAlt: "Barista crafting specialty coffee"
          }}
          phoneTwo={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883153713-fmq71zt1.jpg",
            imageAlt: "Cozy coffee shop seating area"
          }}
          useInvertedBackground="noInvert"
          buttons={[{ text: "Learn Our Mission", href: "#" }]}
        />
      </div>
      
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardEight
          title="Loved by Our Community"
          description="See what our regular customers have to say about BrewBlend"
          tag="Customer Stories"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              role: "Coffee Enthusiast",
              company: "Local Marketing Agency",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883155291-owzrfn8x.jpg",
              imageAlt: "Sarah Mitchell portrait"
            },
            {
              id: "2",
              name: "James Chen",
              role: "Creative Director",
              company: "Design Studio",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883156680-jswmc8ge.jpg",
              imageAlt: "James Chen portrait"
            },
            {
              id: "3",
              name: "Elena Rodriguez",
              role: "Writer & Editor",
              company: "Independent Author",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883158848-kjs9pago.jpg",
              imageAlt: "Elena Rodriguez portrait"
            },
            {
              id: "4",
              name: "Marcus Johnson",
              role: "Software Engineer",
              company: "Tech Company",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883160025-adjg2yuk.jpg",
              imageAlt: "Marcus Johnson portrait"
            }
          ]}
        />
      </div>
      
      <div id="social-proof" data-section="social-proof">
        <SocialProofThree
          title="Trusted Partnerships"
          description="We partner with the world's finest coffee roasters and suppliers"
          tag="Our Partners"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883161482-ndzguo3t.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883162933-lt3yb3mi.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883164070-tyetq5py.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883165489-ia9cr8hi.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883166704-xcy304i3.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883167804-way37y4m.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883168753-48qmhbyu.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765883170081-1rl2c51o.jpg"
          ]}
          speed={40}
          topMarqueeDirection="left"
        />
      </div>
      
      <div id="faq" data-section="faq">
        <FaqDouble
          title="Common Questions"
          description="Everything you need to know about visiting BrewBlend"
          tag="Help & Info"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What are your opening hours?",
              content: "We're open daily from 6:00 AM to 10:00 PM. We close on major holidays. Check our social media for holiday hours."
            },
            {
              id: "2",
              title: "Do you offer WiFi?",
              content: "Yes, free high-speed WiFi is available for all our customers. Simply ask for the password at the counter."
            },
            {
              id: "3",
              title: "Can I order online?",
              content: "We accept online orders for pickup through our website and mobile app. Orders are ready within 15 minutes."
            },
            {
              id: "4",
              title: "Do you have vegan options?",
              content: "Absolutely! We offer oat milk, almond milk, coconut milk, and soy milk as dairy alternatives for all drinks."
            },
            {
              id: "5",
              title: "Can I host an event at BrewBlend?",
              content: "Yes, we offer private event space for up to 40 people. Contact us at events@brewblend.com for details and availability."
            },
            {
              id: "6",
              title: "Do you have a loyalty program?",
              content: "Yes, join our BrewBlend Rewards program and earn points on every purchase. Every 10th coffee is free!"
            }
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to experience the perfect cup of coffee? Visit us today or get in touch with any questions. We'd love to serve you."
          animationType="reveal-blur"
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Reserve a Table", href: "#" },
            { text: "Contact Us", href: "#" }
          ]}
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterCard
          logoText="BrewBlend"
          copyrightText="© 2025 BrewBlend. All rights reserved."
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Facebook" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Twitter" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}