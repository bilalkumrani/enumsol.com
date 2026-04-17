import './style.css'
import { createIcons, Zap, Shield, Cpu, Layers, Rocket, Award, ExternalLink, Mail, ArrowRight } from 'lucide';

// Initialize Lucide Icons
const icons = { Zap, Shield, Cpu, Layers, Rocket, Award, ExternalLink, Mail, ArrowRight };

document.querySelector('#app').innerHTML = `
  <main>
    <!-- Hero Section -->
    <section class="hero-section section-padding">
      <div class="container">
        <div class="hero-content" style="text-align: center;">
          <h1 class="hero-title">
            Turning fragile AI ideas into <span class="gradient-text">Scalable SaaS Systems.</span>
          </h1>
          <p class="hero-sub">
            High-performance engineering agency helping founders build reliable, AI-assisted applications and robust architectures that scale with their vision.
          </p>
          <div style="display: flex; gap: 1.5rem; justify-content: center; animation: fadeInUp 1s ease-out 0.4s both;">
            <a href="#portfolio" class="btn btn-primary" style="padding: 1.2rem 2.5rem; font-size: 1.1rem;">View Our Work <i data-lucide="arrow-right"></i></a>
            <a href="https://calendly.com/bilalkumrani/30min" target="_blank" class="btn btn-outline" style="padding: 1.2rem 2.5rem; font-size: 1.1rem;">Schedule a Call</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="section-padding" style="background: var(--bg-dark-soft);">
      <div class="container">
        <div class="reveal" style="text-align: center; margin-bottom: 5rem;">
          <h2 class="section-title">Our <span class="gradient-text">Capabilities</span></h2>
          <p style="color: var(--text-secondary); font-size: 1.1rem;">Engineering the backbone of ambitious digital products.</p>
        </div>
        <div class="grid grid-3">
          <div class="glass service-card reveal delay-1" style="padding: 3rem;">
            <div style="color: var(--accent-primary); margin-bottom: 1.5rem;"><i data-lucide="layers" size="40"></i></div>
            <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">Full-Stack Engineering</h3>
            <p style="color: var(--text-secondary); line-height: 1.7;">
              End-to-end development focused on performance and maintainability. We build systems that don't just work, but excel under load.
            </p>
          </div>
          <div class="glass service-card reveal delay-2" style="padding: 3rem;">
            <div style="color: var(--accent-primary); margin-bottom: 1.5rem;"><i data-lucide="cpu" size="40"></i></div>
            <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">AI Integration Layer</h3>
            <p style="color: var(--text-secondary); line-height: 1.7;">
              Deep integration of LLMs and machine learning. We handle the complexity of prompt engineering, vector DBs, and agentic workflows.
            </p>
          </div>
          <div class="glass service-card reveal delay-3" style="padding: 3rem;">
            <div style="color: var(--accent-primary); margin-bottom: 1.5rem;"><i data-lucide="shield" size="40"></i></div>
            <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">Scalable Systems</h3>
            <p style="color: var(--text-secondary); line-height: 1.7;">
              Cloud infrastructure designed for reliability. We bridge the gap between "working prototype" and "production-ready system."
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Portfolio Section -->
    <section id="portfolio" class="section-padding">
      <div class="container">
        <div class="reveal" style="text-align: center; margin-bottom: 5rem;">
          <h2 class="section-title">Proven <span class="gradient-text">Impact</span></h2>
          <p style="color: var(--text-secondary); font-size: 1.1rem;">Refined case studies from our agency's track record.</p>
        </div>
        <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(380px, 1fr)); gap: 3rem;">
          <div class="glass portfolio-card reveal">
            <div style="padding: 3rem; flex: 1;">
              <h3 style="font-size: 1.75rem; margin-bottom: 0.75rem;">DocuGuardian</h3>
              <p style="color: var(--accent-primary); margin-bottom: 1.5rem; font-size: 0.85rem; font-weight: 700; text-transform: uppercase;">UI/UX & Accessibility</p>
              <p style="color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.7;">
                Led the transformation of a secure document platform. Emphasized inclusive UX and senior-friendly design, improving engagement for non-technical users.
              </p>
            </div>
            <div style="padding: 0 3rem 3rem 3rem;">
              <a href="https://docuguardian.com" target="_blank" class="btn btn-outline" style="width: 100%; justify-content: center;">Case Study Details <i data-lucide="external-link" size="18"></i></a>
            </div>
          </div>
          <div class="glass portfolio-card reveal">
            <div style="padding: 3rem; flex: 1;">
              <h3 style="font-size: 1.75rem; margin-bottom: 0.75rem;">Sparklyst</h3>
              <p style="color: var(--accent-primary); margin-bottom: 1.5rem; font-size: 0.85rem; font-weight: 700; text-transform: uppercase;">Rapid SaaS Deployment</p>
              <p style="color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.7;">
                Engineered a comprehensive micro-marketing suite from ground zero to production in just 8 weeks, prioritizing speed-to-market without compromising quality.
              </p>
            </div>
            <div style="padding: 0 3rem 3rem 3rem;">
              <a href="https://sparklyst.app" target="_blank" class="btn btn-outline" style="width: 100%; justify-content: center;">View Platform <i data-lucide="external-link" size="18"></i></a>
            </div>
          </div>
          <div class="glass portfolio-card reveal">
            <div style="padding: 3rem; flex: 1;">
              <h3 style="font-size: 1.75rem; margin-bottom: 0.75rem;">VentureMind AI</h3>
              <p style="color: var(--accent-primary); margin-bottom: 1.5rem; font-size: 0.85rem; font-weight: 700; text-transform: uppercase;">AI Integrity & Reliability</p>
              <p style="color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.7;">
                Overhauled the AI integration layer to handle complex concurrent requests, ensuring 99.9% uptime for paying enterprise clients.
              </p>
            </div>
            <div style="padding: 0 3rem 3rem 3rem;">
              <a href="https://venturemind.ai" target="_blank" class="btn btn-outline" style="width: 100%; justify-content: center;">System Overview <i data-lucide="external-link" size="18"></i></a>
            </div>
          </div>
          <div class="glass portfolio-card reveal">
            <div style="padding: 3rem; flex: 1;">
              <h3 style="font-size: 1.75rem; margin-bottom: 0.75rem;">Sunt.tech</h3>
              <p style="color: var(--accent-primary); margin-bottom: 1.5rem; font-size: 0.85rem; font-weight: 700; text-transform: uppercase;">API Strategy & Backend</p>
              <p style="color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.7;">
                Architected a high-scale supplier rating system with a focus on data integrity and clean, well-documented API endpoints for public sector use.
              </p>
            </div>
            <div style="padding: 0 3rem 3rem 3rem;">
              <a href="https://sunt.tech" target="_blank" class="btn btn-outline" style="width: 100%; justify-content: center;">Architecture Review <i data-lucide="external-link" size="18"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Credentials Section -->
    <section class="section-padding" style="background: var(--bg-dark-soft); border-top: 1px solid var(--glass-border);">
      <div class="container">
        <div class="grid grid-3 reveal" style="text-align: center; margin-bottom: 6rem;">
          <div>
            <div style="font-size: 4rem; font-weight: 800; color: var(--accent-primary); margin-bottom: 0.5rem;">7+</div>
            <p style="color: var(--text-secondary); font-size: 1.1rem; font-weight: 500;">Years Leadership</p>
          </div>
          <div>
            <div style="font-size: 4rem; font-weight: 800; color: var(--accent-primary); margin-bottom: 0.5rem;">35+</div>
            <p style="color: var(--text-secondary); font-size: 1.1rem; font-weight: 500;">SaaS Deliveries</p>
          </div>
          <div>
            <div style="font-size: 4rem; font-weight: 800; color: var(--accent-primary); margin-bottom: 0.5rem;">2.3k</div>
            <p style="color: var(--text-secondary); font-size: 1.1rem; font-weight: 500;">Build Hours</p>
          </div>
        </div>
        
        <div class="reveal" style="display: flex; justify-content: center; flex-wrap: wrap; gap: 4rem; align-items: center;">
          <div style="display: flex; align-items: center; gap: 1rem; color: var(--text-secondary);">
            <i data-lucide="award" size="24"></i> <span style="font-weight: 600; color: var(--text-primary);">Google Certified</span>
          </div>
          <div style="display: flex; align-items: center; gap: 1rem; color: var(--text-secondary);">
            <i data-lucide="award" size="24"></i> <span style="font-weight: 600; color: var(--text-primary);">IBM Software Essentials</span>
          </div>
          <div style="display: flex; align-items: center; gap: 1rem; color: var(--text-secondary);">
            <i data-lucide="zap" size="24"></i> <span style="font-weight: 600; color: var(--text-primary);">Upwork Top Rated Plus</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section id="testimonials" class="section-padding">
      <div class="container">
        <div class="reveal" style="text-align: center; margin-bottom: 5rem;">
          <h2 class="section-title">Global <span class="gradient-text">Recognition</span></h2>
          <p style="color: var(--text-secondary); font-size: 1.1rem;">Decisive technical leadership anchored in production excellence.</p>
        </div>
        <div class="grid grid-3">
          <div class="glass reveal delay-1" style="padding: 2.5rem;">
            <p style="font-style: italic; color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.7;">
              "The architectural thinking was on another level. They didn't just write code; they owned the entire infrastructure strategy."
            </p>
            <div style="font-weight: 700;">Director of Engineering</div>
            <div style="font-size: 0.85rem; color: var(--accent-primary);">AI Platform</div>
          </div>
          <div class="glass reveal delay-2" style="padding: 2.5rem;">
            <p style="font-style: italic; color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.7;">
              "Exceptional speed without sacrificing quality. A rare partner that understands both business goals and deep technical constraints."
            </p>
            <div style="font-weight: 700;">Co-Founder & CEO</div>
            <div style="font-size: 0.85rem; color: var(--accent-primary);">Startup X</div>
          </div>
          <div class="glass reveal delay-3" style="padding: 2.5rem;">
            <p style="font-style: italic; color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.7;">
              "Handled the scaling of our AI engine from prototype to thousands of users with zero downtime. Highly recommended."
            </p>
            <div style="font-weight: 700;">VPE</div>
            <div style="font-size: 0.85rem; color: var(--accent-primary);">Fintech SaaS</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <footer id="contact" class="section-padding">
      <div class="container">
        <div class="cta-box reveal">
          <h2 style="font-size: clamp(2.5rem, 6vw, 4rem); margin-bottom: 2rem;">Build your vision <span class="gradient-text">correctly.</span></h2>
          <p style="font-size: 1.25rem; color: var(--text-secondary); margin-bottom: 3.5rem; max-width: 700px; margin-left: auto; margin-right: auto;">
            Stop fighting with fragile systems. Partner with Enumsol to engineer a product that scales with your ambition.
          </p>
          <div style="display: flex; gap: 1.5rem; justify-content: center; flex-wrap: wrap;">
            <a href="mailto:info@enumsol.com" class="btn btn-primary" style="padding: 1.2rem 3rem; font-size: 1.2rem;">
              Partner with Us <i data-lucide="mail"></i>
            </a>
            <a href="https://calendly.com/bilalkumrani/30min" target="_blank" class="btn btn-outline" style="padding: 1.2rem 3rem; font-size: 1.2rem;">
              Book a Strategy Call
            </a>
          </div>
        </div>
        
        <div style="margin-top: 6rem; display: flex; justify-content: space-between; align-items: flex-start; padding-top: 3rem; border-top: 1px solid var(--glass-border); flex-wrap: wrap; gap: 2rem;">
          <div>
            <div class="logo">ENUMSOL<span style="color: var(--accent-primary)">.</span></div>
            <p style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.5rem; line-height: 1.6;">
              Premium Engineering Agency<br>
              30 N Gould St Ste R<br>
              Sheridan, WY 82801
            </p>
          </div>
          <div style="text-align: right;">
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              © ${new Date().getFullYear()} Enumsol Engineering. All rights reserved.
            </p>
            <div style="display: flex; gap: 1.5rem; margin-top: 1rem; justify-content: flex-end;">
              <a href="mailto:Bilal@enumsol.com" class="nav-link">Bilal@enumsol.com</a>
              <a href="#" class="nav-link">LinkedIn</a>
              <a href="#" class="nav-link">GitHub</a>
              <a href="#" class="nav-link">Upwork</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </main>
`;

// Render icons
createIcons({ icons });

// Navbar scroll logic
const nav = document.querySelector('#navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Scroll Reveal Observer
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
