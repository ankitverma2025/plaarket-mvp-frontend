import React from 'react';
import LeadCaptureForm from './components/LeadCaptureFormMVP1/LeadCaptureForm';
import { CheckCircleIcon, ChartBarIcon, GlobeAltIcon, UsersIcon } from '@heroicons/react/24/solid';
import './App.css';
import { BASE } from './config'; 
import { useEffect, useState } from "react"; // keep only once if already imported




async function createLeadTest() {
  const res = await fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test User",
      email: "test@example.com",
      company: "Plaarket",
      phone: "0000000000",
      businessType: "Tester",
      materials: ["Organic Cotton", "FSC Paper"], // or a string—your backend can normalize later
      message: "Hello from test button"
    })
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`POST failed: ${res.status} ${text}`);
  }
  return res.json(); // expect { id: ... } or similar
}


async function health() {
  const res = await fetch(`${BASE}/api/health`);
  if (!res.ok) throw new Error(`Health failed: ${res.status}`);
  return res.json(); // { ok: true }
}

// Main Page code
// moving banner
const MovingBanner = () => (
  <header className="moving-banner">
    <p className="banner-text">Plaarket – Redefining Markets for the Planet | India’s First B2B Marketplace for Sustainable, Impact-Driven Sourcing
    </p>
  </header>
);
// Component for the top bar
const TopBar = () => (
  <div className="top-bar">
    <div className="logo">
      <span>Plaarket</span>
    </div>
    <nav className="nav-menu">
      <ul className="nav-list">
        <li><a href="#" className="nav-link">Home</a></li>
        <li><a href="#" className="nav-link">Solutions</a></li>
        <li><a href="#" className="nav-link">Products</a></li>
        <li><a href="#" className="nav-link">How it works</a></li>
        <li><a href="#" className="nav-link">About us</a></li>
        <li><a href="#" className="nav-link">News</a></li>
        <li><a href="#" className="nav-link">Blog</a></li>
        <li><button className="sign-up-btn" onClick={() => window.location.href = "#signup"}>Sign Up</button></li>
      </ul>
    </nav>
  </div>
);

const Header = () => (
  <header className="header">
    
    <div className="container">
      <h1 className="header-title">The B2B Marketplace for verified Sustainable Products</h1>
      <p className="header-subtitle">
        We connect buyers, sellers, and recyclers to build transparent, sustainable supply chains and combat greenwashing.
      </p>
      <a href="#signup" className="sign-up-btn">
        Join Our Early Adopter Program
      </a>
    </div>
  </header>
);

const ProblemsSection = () => (
  <section id="problems" className="problems-section">
    <div className="container">
      <h2 className="section-title">The Problems We're Solving</h2>
      <div className="grid-container">
        <div className="card">
          <span className="card-icon">❌</span>
          <h3 className="card-title">Hard to find trusted partners</h3>
          <p className="card-text">Finding partners who are truly committed to sustainability shouldn't be a full-time job. We simplify the search.</p>
        </div>
        <div className="card">
          <span className="card-icon">🌱</span>
          <h3 className="card-title">Greenwashing</h3>
          <p className="card-text">We cut through the noise with verified data, so you can be confident that what you're buying is genuinely green.</p>
        </div>
        <div className="card">
          <span className="card-icon">📊</span>
          <h3 className="card-title">Fragmented procurement</h3>
          <p className="card-text">Our platform centralizes the process, making it simple to find, compare, and manage responsible products all in one place.</p>
        </div>
        <div className="card">
          <span className="card-icon">📈</span>
          <h3 className="card-title">Helping with ESG targets</h3>
          <p className="card-text">We're building the tools to help you effortlessly track and report on your ESG targets.</p>
        </div>
      </div>
    </div>
  </section>
);

const FeaturesSection = () => (
  <section id="features" className="features-section">
    <div className="container">
      <h2 className="section-title">Key Features of Our Platform</h2>
      <div className="grid-container">
        <div className="card text-center">
          <CheckCircleIcon className="feature-icon" />
          <h3 className="card-title">Vetted Partners</h3>
          <p className="card-text">Every seller and recycler on our platform is carefully vetted to ensure genuine commitment to sustainability.</p>
        </div>
        <div className="card text-center">
          <ChartBarIcon className="feature-icon" />
          <h3 className="card-title">ESG Reporting Tools</h3>
          <p className="card-text">Easily track and report on your ESG targets with our intuitive dashboard.</p>
        </div>
        <div className="card text-center">
          <GlobeAltIcon className="feature-icon" />
          <h3 className="card-title">Transparent Supply Chains</h3>
          <p className="card-text">Gain full visibility into the lifecycle of products, from sourcing to disposal, with verified data.</p>
        </div>
        <div className="card text-center">
          <UsersIcon className="feature-icon" />
          <h3 className="card-title">Community & Networking</h3>
          <p className="card-text">Connect with other like-minded businesses to share best practices and drive a more sustainable economy.</p>
        </div>
      </div>
    </div>
  </section>
);

const HowItWorksSection = () => (
  <section id="how-it-works" className="how-it-works-section">
    <div className="container">
      <h2 className="section-title">How Our Concierge MVP Works</h2>
      <div className="grid-container grid-3-cols">
        <div className="card text-center">
          <span className="card-icon">1️⃣</span>
          <h3 className="card-title">You Submit Your Needs</h3>
          <p className="card-text">Fill out our simple form telling us if you're a buyer, seller, or recycler and what you're looking for.</p>
        </div>
        <div className="card text-center">
          <span className="card-icon">2️⃣</span>
          <h3 className="card-title">We Go to Work</h3>
          <p className="card-text">Our expert team personally reviews your submission and begins searching our network of vetted partners.</p>
        </div>
        <div className="card text-center">
          <span className="card-icon">3️⃣</span>
          <h3 className="card-title">You Get Connected</h3>
          <p className="card-text">We connect you directly with the right partners, saving you time and giving you confidence in your sustainable choices.</p>
        </div>
      </div>
    </div>
  </section>
);

const TestimonialSection = () => (
  <section id="testimonials" className="testimonial-section">
    <div className="container">
      <div className="testimonial-quote">
        <blockquote>
          "Finding truly sustainable partners was a huge challenge for us. This platform is a game-changer; it saved us countless hours and gave us peace of mind."
        </blockquote>
        <div className="testimonial-author">- Alex Chen, Head of Procurement at Innovate Eco</div>
      </div>
    </div>
  </section>
);

const FAQSection = () => (
  <section id="faq" className="faq-section">
    <div className="container">
      <h2 className="section-title">Frequently Asked Questions</h2>
      <div className="grid-container grid-3-cols">
        <div className="card">
          <h3 className="card-title">Is this a fully automated marketplace?</h3>
          <p className="card-text">Not yet! This is our "Concierge MVP." We manually connect early adopters to ensure a high-quality experience and to better understand your needs as we build the full platform.</p>
        </div>
        <div className="card">
          <h3 className="card-title">How do you vet your partners?</h3>
          <p className="card-text">We have a rigorous process that includes reviewing certifications, supply chain documentation, and a direct interview with each partner to ensure their values align with ours.</p>
        </div>
        <div className="card">
          <h3 className="card-title">What kind of products are available?</h3>
          <p className="card-text">Our network includes a wide range of sustainable products, from eco-friendly packaging and materials to innovative recycled components.</p>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <p>&copy; 2024 Sustainable B2B Marketplace. All rights reserved.</p>
    </div>
  </footer>
);

const App = () => {
  return (
    <div>
      <MovingBanner/>
      <TopBar/>
      <Header />
      <ProblemsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialSection />
      <LeadCaptureForm />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default App;
