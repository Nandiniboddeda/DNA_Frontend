import React from 'react';
import { ArrowRight, CheckCircle, Target } from 'lucide-react';
import './MembersPlan.css';
import { LandingHeader } from './LandingHeader';
import Footer from '../../consulting-section/components/Footer';
import LandingHero from './LandingHero';

const Members = () => {
  const membershipPlans = [
    {
      name: 'Basic',
      price: '₹20,000',
      period: '/year',
      features: [
        'Profile creation & verification',
        'Basic networking (50 connections)',
        'Chapter membership (1 chapter)',
        'Standard messaging',
        'Monthly newsletter',
        'Basic referral system'
      ],
      highlighted: true,
      color: '#dc2626'
    },
    {
      name: 'Professional',
      price: '₹30,000',
      period: '/year',
      features: [
        'Everything in Basic',
        'Advanced networking (200 connections)',
        'Multiple chapters (3 chapters)',
        'Priority referrals',
        'Webinar access',
        'Basic analytics',
        'CME credits included'
      ],
      highlighted: false,
      color: '#6b7280'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      features: [
        'Everything in Professional',
        'Unlimited connections',
        'Unlimited chapters',
        'Premium referrals',
        'Event hosting access',
        'Advanced analytics',
        'Priority support'
      ],
      highlighted: false,
      color: '#059669'
    }
  ];

  return (
    <div className="dna-members-page">
      <LandingHeader />
      <LandingHero pageName={"Membership Plans"} />
      <div className="dna-container">
        <div className="dna-section-header">
          <div className="dna-header-wrapper">

            <div className="dna-title-container">
              <div className="dna-title-row">
                <h2 className="dna-main-title">Choose Your Perfect</h2>
                <h2 className="dna-highlight-title">DNA Plan</h2>
              </div>
              <div className="dna-title-divider"></div>
            </div>
            <p className="dna-subtitle">Flexible pricing designed for medical professionals at every stage</p>
          </div>
        </div>

        <div className="dna-pricing-grid">
          {membershipPlans.map((plan, index) => {
            const ribbonClass = plan.name.toLowerCase() === 'basic' ? 'dna-basic' : 
                             plan.name.toLowerCase() === 'professional' ? 'dna-professional' : 'dna-enterprise';
            const buttonClass = plan.highlighted ? 'dna-primary' : 'dna-secondary';
            
            return (
              <div key={index} className={`dna-pricing-card ${plan.highlighted ? 'dna-featured' : ''}`}>
                <div className={`dna-price-ribbon ${ribbonClass}`}>
                  <div className="dna-ribbon-content">
                    <div className="dna-price-amount">{plan.price}</div>
                    <div className="dna-price-period">{plan.period}</div>
                  </div>
                </div>

                <div className="dna-card-header">
                  <h3 className="dna-plan-name">{plan.name}</h3>
                </div>

                <div className="dna-features-list">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="dna-feature-item">
                      <div className="dna-feature-icon">
                        <CheckCircle size={14} />
                      </div>
                      <span className="dna-feature-text">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  className={`dna-action-button ${buttonClass}`}
                >
                  {plan.highlighted ? 'Get Started' : 'Launching Soon'}
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Members;