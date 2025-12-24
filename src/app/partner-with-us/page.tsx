import React, { useState, useEffect } from 'react';
import partnerHeroImg from "../../assets/partnerwithus/partnerwithus.avif";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

// Import franchise highlight images
import franchiseFeeImg from "../../assets/partnerwithus/franchisefee.avif";
import CityRightsImg from "../../assets/partnerwithus/cityrights.avif";
import MarginImg from "../../assets/partnerwithus/margin.avif";
import DisplaycottagesImg from "../../assets/partnerwithus/displaycottages.avif";
import DisplayPlotImg from "../../assets/partnerwithus/displayplot.avif";
import MarketingsupportImg from "../../assets/partnerwithus/marketingsupport.avif";
import salesImg from "../../assets/partnerwithus/salesexecutive.avif";
import incomeImg from "../../assets/partnerwithus/additionalincome.avif";
import callIcon from "../../assets/partnerwithus/call.png";
import architectIcon from "../../assets/partnerwithus/architect.png";
import officeIcon from "../../assets/partnerwithus/office-building.png";
export default function PartnerWithUsPage() {
  const [showSlideUp, setShowSlideUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;

      if (scrollPosition > windowHeight * 0.4) {
        setShowSlideUp(true);
      } else {
        setShowSlideUp(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tilt effect handler for franchise model cards
  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'rotate(3deg) scale(1.05)';
    card.style.zIndex = '50';
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'rotate(0deg) scale(1)';
    card.style.zIndex = '1';
  };

  // Apply Now Form State (Simple form - matches your image requirements)
  const [applyForm, setApplyForm] = useState({
    name: '', // Just "name" field for Apply Now
    email: '',
    phone: '',
    city: '',
    consent: true
  });

  const [applyErrors, setApplyErrors] = useState({});
  const [applyTouched, setApplyTouched] = useState({});

  // Contact Us Form State (Detailed form with lastName and message)
  const [contactForm, setContactForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    message: '',
    consent: true
  });

  const [contactErrors, setContactErrors] = useState({});
  const [contactTouched, setContactTouched] = useState({});

  // Apply Now Handlers
  const handleApplyChange = (e) => {
    const { name, value, type, checked } = e.target;
    setApplyForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (applyErrors[name]) {
      setApplyErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    if (!applyTouched[name]) {
      setApplyTouched(prev => ({
        ...prev,
        [name]: true
      }));
    }
  };

  const handleApplyPhoneChange = (value) => {
    setApplyForm(prev => ({
      ...prev,
      phone: value
    }));
    
    if (applyErrors.phone) {
      setApplyErrors(prev => ({
        ...prev,
        phone: ''
      }));
    }
    
    if (!applyTouched.phone) {
      setApplyTouched(prev => ({
        ...prev,
        phone: true
      }));
    }
  };

  const validateApplyField = (name, value) => {
    switch (name) {
      case 'name':
        return value.trim() ? '' : 'Enter your name.';
      case 'email':
        if (!value.trim()) return 'Enter an email address.';
        if (!/\S+@\S+\.\S+/.test(value)) return 'Enter a valid email address like example@mysite.com.';
        return '';
      case 'phone':
        return value.trim() ? '' : 'Enter a phone number.';
      case 'city':
        return value.trim() ? '' : 'Enter your city.';
      case 'consent':
        return value ? '' : 'Check the box to continue.';
      default:
        return '';
    }
  };

  const handleApplyBlur = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    
    const error = validateApplyField(name, fieldValue);
    if (error) {
      setApplyErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
    
    setApplyTouched(prev => ({
      ...prev,
      [name]: true
    }));
  };

  const validateApplyAll = () => {
    const newErrors = {};
    
    Object.keys(applyForm).forEach(key => {
      const error = validateApplyField(key, applyForm[key]);
      if (error) {
        newErrors[key] = error;
      }
    });
    
    setApplyErrors(newErrors);
    
    const allTouched = {};
    Object.keys(applyForm).forEach(key => {
      allTouched[key] = true;
    });
    setApplyTouched(allTouched);
    
    return Object.keys(newErrors).length === 0;
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    
    if (validateApplyAll()) {
      console.log('Apply Now Form submitted:', applyForm);
      alert('Application submitted successfully!');
    }
  };

  // Contact Us Handlers
  const handleContactChange = (e) => {
    const { name, value, type, checked } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (contactErrors[name]) {
      setContactErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    if (!contactTouched[name]) {
      setContactTouched(prev => ({
        ...prev,
        [name]: true
      }));
    }
  };

  const handleContactPhoneChange = (value) => {
    setContactForm(prev => ({
      ...prev,
      phone: value
    }));
    
    if (contactErrors.phone) {
      setContactErrors(prev => ({
        ...prev,
        phone: ''
      }));
    }
    
    if (!contactTouched.phone) {
      setContactTouched(prev => ({
        ...prev,
        phone: true
      }));
    }
  };

  const validateContactField = (name, value) => {
    switch (name) {
      case 'firstName':
        return value.trim() ? '' : 'Enter a first name.';
      case 'lastName':
        return value.trim() ? '' : 'Enter a last name.';
      case 'email':
        if (!value.trim()) return 'Enter an email address.';
        if (!/\S+@\S+\.\S+/.test(value)) return 'Enter a valid email address like example@mysite.com.';
        return '';
      case 'phone':
        return value.trim() ? '' : 'Enter a phone number.';
      case 'city':
        return value.trim() ? '' : 'Enter your city.';
      case 'message':
        return ''; // Optional field
      case 'consent':
        return value ? '' : 'Check the box to continue.';
      default:
        return '';
    }
  };

  const handleContactBlur = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    
    const error = validateContactField(name, fieldValue);
    if (error) {
      setContactErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
    
    setContactTouched(prev => ({
      ...prev,
      [name]: true
    }));
  };

  const validateContactAll = () => {
    const newErrors = {};
    
    Object.keys(contactForm).forEach(key => {
      const error = validateContactField(key, contactForm[key]);
      if (error) {
        newErrors[key] = error;
      }
    });
    
    setContactErrors(newErrors);
    
    const allTouched = {};
    Object.keys(contactForm).forEach(key => {
      allTouched[key] = true;
    });
    setContactTouched(allTouched);
    
    return Object.keys(newErrors).length === 0;
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    
    if (validateContactAll()) {
      console.log('Contact Us Form submitted:', contactForm);
      alert('Message sent successfully!');
    }
  };

  // Card data for Why partner section
  const cards = [
    {
      number: 1,
      title: "Trusted by Leading Resort Brands",
      description: "Pre Fab Home is the preferred partner for some of India's top luxury resorts, boutique hotels, and glamping destinations. Our modular cottages have been installed in high-end hospitality projects across the country — a testament to the trust we've earned through quality, consistency, and innovation."
    },
    {
      number: 2,
      title: "19+ Years of Manufacturing Experience",
      description: "With over 19 years in the industry, Pre Fab Home brings deep expertise in prefab technology, modular engineering, and large-scale production. Our in-house team handles everything — from design and fabrication to transport and installation — ensuring reliable delivery and uncompromised quality every time."
    },
    {
      number: 3,
      title: "National Advertising Support",
      description: "Franchise partners benefit from extensive brand promotion through national-level advertising across digital platforms, magazines, exhibitions, airline media, and social channels. Our dedicated marketing team ensures regular visibility and lead generation for your region."
    },
    {
      number: 4,
      title: "Proven High-Ticket Product Demand",
      description: "Our cottages range from ₹8 lakhs to ₹1.5 crore, catering to a growing market of resort developers, second-home buyers, and premium farm owners. Each confirmed order offers substantial value, with average deal sizes starting from ₹15–20 lakhs and going up to several crores."
    },
    {
      number: 5,
      title: "Zero Franchise Fee Model",
      description: "Unlike traditional franchises, we don't charge any franchise fee. Your investment goes directly into display cottages that you own — making it a risk-mitigated model where you earn from both customer orders and potential homestay rentals. High returns, low entry barriers."
    },
    {
      number: 6,
      title: "Strong After-Sales & Branding Systems",
      description: "From annual maintenance to warranty support and standardised branding guidelines — Pre Fab Home ensures every customer and franchisee experiences consistent, professional service. Our centralized systems and customer care ensure smooth coordination post-installation."
    }
  ];

  // Franchise Model Highlights data
  const franchiseHighlights = [
    {
      image: franchiseFeeImg, 
      description: "₹0 – waived for rapid expansion"
    },
    {
      image: CityRightsImg, 
      description: "Exclusive city-wise rights"
    },
    {
      image: MarginImg, 
      description: "25% on all confirmed orders"
    },
    {
      image: DisplaycottagesImg, 
      description: "₹25–50 lakhs based on city size"
    },
    {
      image: DisplayPlotImg, 
      description: "5,000–10,000 sq. ft (can be on city outskirts)"
    },
    {
      image: MarketingsupportImg, 
      description: "National-level promotions by Pre Fab Home"
    },
    {
      image: salesImg, 
      description: "One staff member required from franchisee"
    },
    {
      image: incomeImg, 
      description: "Display units can be listed as homestays (StayVista, Airbnb etc.)"
    }
  ];

  const franchiseBenefits = [
    {
      title: "Exclusive City Rights with Lead Priority",
      description: "As our official franchise partner, you'll receive exclusive rights for your city, meaning Pre Fab Home will not appoint any other partner within your designated territory. All leads and enquiries generated through our marketing efforts for your region will be directed to you with top priority."
    },
    {
      title: "Comprehensive Onboarding & Training",
      description: "We provide complete onboarding support, including sales training, digital and print catalogues, walkthrough videos, and product knowledge sessions, enabling you to effectively present our prefab homes to clients from day one."
    },
    {
      title: "Digital Presence & Brand Visibility",
      description: "Your location will be showcased on our official website and social platforms. We also assist with Google Business profile setup, store photos, and promotional campaigns to ensure you get visibility and credibility both online and locally."
    },
    {
      title: "Participation in National Events & Exhibitions",
      description: "As a franchise partner, you'll be part of national-level exhibitions and industry expos, where Pre Fab Home showcases new collections and meets high-value customers. You'll benefit from shared branding and the opportunity to connect with serious buyers and decision-makers."
    },
    {
      title: "25% Product Discount with Transparent Settlement",
      description: "You will enjoy a 25% discount on Pre Fab Home' list price on all orders. Any discounts extended to the end customer will be offered from within this margin — allowing you to retain the balance as net profit. Our billing and payment systems ensure transparent transactions and timely settlements."
    },
    {
      title: "Lifetime Support & Growth Opportunities",
      description: "We're committed to building long-term relationships with our franchisees. You'll receive ongoing support, access to upcoming product ranges, special incentives on high-value orders, and guidance to grow your business in alignment with Pre Fab Home' national brand strategy."
    },
  ];

  const whoCanApply = [
    {
      title: "Landowners with a Plot Outside City Limits",
      description: "If you own a piece of land measuring 5,000 to 10,000 sq. ft on the outskirts of a city, this opportunity is ideal for you. You can use your land to install display cottages — which also double up as income-generating homestays — making your land an asset that markets and earns at the same time."
    },
    {
      title: "Entrepreneurs or Investors in Real Estate & Hospitality",
      description: "Whether you already run a resort, hotel, or real estate business, or are looking to diversify into high-return assets, this franchise model is perfectly suited. With Pre Fab Home' established brand name and high-ticket prefab offerings, you can quickly tap into India's booming modular construction demand."
    },
    {
      title: "Existing Construction or Home Decor Businesses",
      description: "If you're already in the business of construction, interiors, furniture, landscaping, or architecture, this partnership offers a complementary revenue stream. You'll be able to expand your offerings to clients by providing premium modular homes, weekend villas, and farm stay cottages."
    },
    {
      title: "Individuals Passionate About Design, Architecture & Sustainability",
      description: "You don't need to be a business tycoon to become a partner. If you're someone who appreciates eco-friendly living, good design, and innovation in housing, this is your chance to turn that passion into a profitable business — with full training and support from our team."
    },
  ];

<style jsx="true">{`
  /* Reset PhoneInput styles */
  .react-tel-input {
    font-family: Arial, sans-serif !important;
  }
  
  .react-tel-input .form-control {
    width: 100% !important;
    height: 48px !important;
    padding-left: 60px !important;
    font-size: 16px !important;
    border: none !important; /* Remove all borders */
    border-radius: 0 !important;
    color: #333 !important;
    background-color: transparent !important;
    font-family: Arial, sans-serif !important;
    box-shadow: none !important;
  }
  
  .react-tel-input .form-control:focus {
    border: none !important;
    box-shadow: none !important;
    outline: none !important;
  }
  
  .react-tel-input .form-control.invalid-number {
    background-color: transparent !important;
  }
  
  /* Flag dropdown button */
  .react-tel-input .flag-dropdown {
    background-color: transparent !important;
    border: none !important;
    border-radius: 4px 0 0 4px !important;
  }
  
  .react-tel-input .selected-flag {
    background-color: transparent !important;
    width: 60px !important;
    height: 48px !important;
    border-radius: 4px 0 0 4px !important;
  }
  
  .react-tel-input .selected-flag:hover {
    background-color: #f5f5f5 !important;
  }
  
  .react-tel-input .selected-flag:focus {
    background-color: transparent !important;
  }
  
  /* Dropdown arrow */
  .react-tel-input .selected-flag .arrow {
    border-top: 4px solid #555 !important;
    border-left: 4px solid transparent !important;
    border-right: 4px solid transparent !important;
    margin-left: 5px !important;
  }
  
  .react-tel-input .selected-flag .arrow.up {
    border-top: none !important;
    border-bottom: 4px solid #555 !important;
  }
  
  /* Country dropdown list */
  .react-tel-input .country-list {
    margin: 4px 0 0 0 !important;
    padding: 0 !important;
    border: 1px solid #ddd !important;
    border-radius: 4px !important;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important;
    background-color: #fff !important;
    width: 300px !important;
    max-height: 300px !important;
    overflow-y: auto !important;
    font-family: Arial, sans-serif !important;
  }
  
  .react-tel-input .country-list .country {
    padding: 10px 12px !important;
    font-size: 14px !important;
    line-height: 1.4 !important;
    color: #333 !important;
    border-bottom: 1px solid #f0f0f0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
  }
  
  .react-tel-input .country-list .country:last-child {
    border-bottom: none !important;
  }
  
  .react-tel-input .country-list .country:hover {
    background-color: #f8f8f8 !important;
  }
  
  .react-tel-input .country-list .country.highlight {
    background-color: #e8f0fe !important;
  }
  
  .react-tel-input .country-list .country-name {
    color: #333 !important;
    font-size: 14px !important;
    font-weight: normal !important;
  }
  
  .react-tel-input .country-list .dial-code {
    color: #666 !important;
    font-size: 14px !important;
    font-weight: normal !important;
  }
  
  /* Search box in dropdown */
  .react-tel-input .country-list .search {
    position: sticky !important;
    top: 0 !important;
    background: #fff !important;
    z-index: 2 !important;
    padding: 12px !important;
    border-bottom: 1px solid #ddd !important;
    margin: 0 !important;
  }
  
  .react-tel-input .country-list .search-box {
    width: 100% !important;
    padding: 10px 12px !important;
    border: 1px solid #ddd !important;
    border-radius: 4px !important;
    font-size: 14px !important;
    color: #333 !important;
    background-color: #fff !important;
    font-family: Arial, sans-serif !important;
  }
  
  .react-tel-input .country-list .search-box:focus {
    outline: none !important;
    border-color: #666 !important;
  }
  
  .react-tel-input .country-list .search-box::placeholder {
    color: #999 !important;
  }
  
  /* No country found message */
  .react-tel-input .country-list .no-entries-message {
    padding: 20px !important;
    text-align: center !important;
    color: #666 !important;
    font-size: 14px !important;
  }
`}</style>

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#000' }}>
      {/* HERO (FULL IMAGE VISIBLE) */}
      <div style={{
        height: '100vh',
        width: '100%',
        position: 'sticky',
        top: 0,
        zIndex: 1,
        backgroundImage: `url(${partnerHeroImg})`,
        backgroundSize: 'contain',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundColor: '#000'
      }} />

      {/* CONTENT */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        backgroundColor: '#fff',
        boxShadow: '0 -20px 50px rgba(0,0,0,0.3)'
      }}>
        {/* STATIC BANNER */}
        <div style={{
          background: '#000',
          color: '#ffd700',
          padding: '14px 0px',
          fontSize: '32px',
          fontWeight: '700',
          marginBottom: '40px',
          textAlign:'center'
        }}>
          Zero Franchise Fee | Exclusive City Rights | High Returns
        </div>

        {/* APPLY NOW SECTION - Simple Form */}
        <div style={{ padding: '0px 20px 60px', textAlign: 'center' }}>
          <h2 style={{ 
            fontSize: '22px', 
            fontWeight: '700', 
            marginBottom: '30px',
            color: '#333'
          }}>
            Apply Now!
          </h2>

          <form onSubmit={handleApplySubmit} style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '20px',
              marginBottom: '20px'
            }}>
              {/* Name Field - Simple for Apply Now */}
              <div style={{ textAlign: 'left' }}>
                <label style={labelStyle}>
                  First name<span style={{ color: '#ff4444' }}>*</span>
                </label>
                <input 
                  name="name"
                  placeholder="Enter your first name" 
                  style={{
                    ...inputStyle, 
                    ...(applyTouched.name && applyErrors.name ? errorInputStyle : {})
                  }}
                  value={applyForm.name}
                  onChange={handleApplyChange}
                  onBlur={handleApplyBlur}
                />
                {applyTouched.name && applyErrors.name && (
                  <div style={errorMessageStyle}>{applyErrors.name}</div>
                )}
              </div>
              
              {/* Email Field */}
              <div style={{ textAlign: 'left' }}>
                <label style={labelStyle}>
                  Email<span style={{ color: '#ff4444' }}>*</span>
                </label>
                <input 
                  name="email"
                  placeholder="Enter your email" 
                  style={{
                    ...inputStyle, 
                    ...(applyTouched.email && applyErrors.email ? errorInputStyle : {})
                  }}
                  value={applyForm.email}
                  onChange={handleApplyChange}
                  onBlur={handleApplyBlur}
                />
                {applyTouched.email && applyErrors.email && (
                  <div style={errorMessageStyle}>{applyErrors.email}</div>
                )}
              </div>
              
              {/* Phone Field */}
           <div style={{ textAlign: 'left' }}>
  <label style={labelStyle}>
    Phone number<span style={{ color: '#ff4444' }}>*</span>
  </label>
  <div style={{ 
    position: 'relative',
    border: '2px solid #ddd',
    borderRadius: '4px',
    ...(applyTouched.phone && applyErrors.phone ? {
      borderColor: '#ff4444',
      backgroundColor: '#fff8f8'
    } : {})
  }}>
    <PhoneInput
      country={'in'}
      value={applyForm.phone}
      onChange={handleApplyPhoneChange}
      inputStyle={{
        width: '100%',
        height: '48px', // Reduced to account for container border
        padding: '0 15px 0 60px',
        fontSize: '16px',
        border: 'none', // Remove internal border
        borderRadius: '0',
        color: '#333',
        backgroundColor: 'transparent',
        fontFamily: 'Arial, sans-serif',
      }}
      inputProps={{
        name: 'phone',
        required: true,
        autoComplete: 'tel',
        onBlur: () => {
          const error = validateApplyField('phone', applyForm.phone);
          if (error) {
            setApplyErrors(prev => ({ ...prev, phone: error }));
          }
          setApplyTouched(prev => ({ ...prev, phone: true }));
        }
      }}
      containerStyle={{
        width: '100%',
        fontFamily: 'Arial, sans-serif'
      }}
      buttonStyle={{
        background: 'transparent',
        border: 'none',
        borderRight: '1px solid #ddd',
        padding: '0 10px 0 15px',
        width: '60px',
        height: '48px',
      }}
      dropdownStyle={{
        border: '1px solid #ddd',
        borderRadius: '4px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        zIndex: 9999,
        maxHeight: '300px',
        overflow: 'auto',
        backgroundColor: '#fff',
        width: '300px'
      }}
      searchStyle={{
        padding: '12px',
        margin: '0',
        borderBottom: '1px solid #ddd',
        fontSize: '14px',
        color: '#333',
        backgroundColor: '#fff'
      }}
      searchPlaceholder="Search countries..."
      enableSearch={true}
      enableAreaCodes={false}
      specialLabel=""
      countryCodeEditable={false}
      placeholder=""
      disableDropdown={false}
    />
  </div>
  {applyTouched.phone && applyErrors.phone && (
    <div style={errorMessageStyle}>{applyErrors.phone}</div>
  )}
</div>

              
              {/* City Field */}
              <div style={{ textAlign: 'left' }}>
                <label style={labelStyle}>
                  City<span style={{ color: '#ff4444' }}>*</span>
                </label>
                <input 
                  name="city"
                  placeholder="Enter your city" 
                  style={{
                    ...inputStyle, 
                    ...(applyTouched.city && applyErrors.city ? errorInputStyle : {})
                  }}
                  value={applyForm.city}
                  onChange={handleApplyChange}
                  onBlur={handleApplyBlur}
                />
                {applyTouched.city && applyErrors.city && (
                  <div style={errorMessageStyle}>{applyErrors.city}</div>
                )}
              </div>
            </div>

            {/* Checkbox */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'flex-start', 
              marginBottom: '25px',
              padding: '0 10px',
              textAlign: 'left'
            }}>
              <input 
                type="checkbox" 
                id="applyConsent"
                name="consent"
                checked={applyForm.consent}
                onChange={handleApplyChange}
                onBlur={handleApplyBlur}
                style={{ 
                  marginRight: '10px', 
                  marginTop: '3px',
                  width: '18px',
                  height: '18px',
                  cursor: 'pointer'
                }} 
              />
              <label htmlFor="applyConsent" style={{ 
                fontSize: '16px', 
                color: '#333',
                cursor: 'pointer',
                lineHeight: '1.4'
              }}>
                Yes, contact me as per my details mentioned above
                <span style={{ color: '#ff4444', marginLeft: '4px' }}>*</span>
              </label>
            </div>
            {applyTouched.consent && applyErrors.consent && (
              <div style={{...errorMessageStyle, textAlign: 'left', padding: '0 10px 0 10px', marginBottom: '20px'}}>
                {applyErrors.consent}
              </div>
            )}

            {/* Submit Button */}
            <button type="submit" style={submitButtonStyle}>
              Submit
            </button>
          </form>
        </div>

        {/* Rest of the content sections */}
        <div style={{ background: 'white', padding: '0px 0px' }}>
          <h3 style={{ textAlign: 'center', fontSize: '35px' }}>
            Franchise Opportunity – Prefab Home Modular Homes &<br></br>  Cottages
          </h3>
          <p style={{
            maxWidth: '900px',
            margin: '30px auto',
            fontSize: '17px',
            color: '#555',
            lineHeight: '1.8',
            fontFamily:"serif"
          }}>
           Prefab Home is a pioneer in the manufacturing of luxury prefab modular cottages and homes in India, with over 19 years of experience serving top resort chains, real estate developers, and individual homeowners. Our innovative modular construction technology enables quick installation, customizable designs, and eco-friendly living — ideal for holiday homes, farmhouses, resorts, and weekend retreats.
          </p>
          <p style={{
            maxWidth: '900px',
            margin: '30px auto',
            fontSize: '17px',
            color: '#555',
            lineHeight: '1.8',
            fontFamily:"serif"
          }}>
         We are now expanding pan India and inviting like-minded entrepreneurs, landowners, and investors to join us through our franchise partnership program. With zero franchise fee, exclusive city rights, and 25% profit margins, Prefab Home offers a highly rewarding business opportunity in the booming prefab housing segment.
          </p>
           <p style={{
            maxWidth: '900px',
            margin: '30px auto',
            fontSize: '17px',
            color: '#555',
            lineHeight: '1.8',
            fontFamily:"serif"
          }}>
          If you're looking to represent a trusted brand with national advertising, premium products, and growing demand — this is the franchise opportunity you've been waiting for.
          </p>
        </div>

        {/* Why partner with Prefab Home section */}
        <div style={{ background: '#B8B5B5', padding: '0px 0px' }}>
          <h2 style={{ textAlign: 'center', fontSize: '30px', marginBottom: '60px',backgroundColor:"black",color:'white',padding:'20px' }}>
            1- Why partner with Prefab Home?
          </h2>

          <div style={{
            maxWidth: '1300px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '30px',
           
          }}>
            {cards.map((card) => (
              <div
                key={card.number}
                style={cardStyle}
              >
                <div style={{
                  ...cardNumStyle,
                  position: 'absolute',
                  top: '-40px',
                  left: '50%',
                  transform: 'translateX(-50%)'
                }}>{card.number}</div>
                <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '25px', marginTop: '25px' ,color:'#011C85'}}>
                  {card.title}
                </h3>
                <p style={{ fontSize: '16px', lineHeight: '2.6', color: '#333' }}>
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2- Franchise Model Highlights section */}
        <div style={{ background: 'white', padding: '0px 0px', }}>
           <h2 style={{ textAlign: 'center', fontSize: '30px', marginBottom: '10px',backgroundColor:"black",color:'white',padding:'20px',marginTop:'0'}}>
         
            2- Franchise Model Highlights
          </h2>

          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)', // 4 cards per row
            gap: '10px',
            
          }}>
            {franchiseHighlights.map((item, index) => (
              <div
                key={index}
                style={franchiseCardStyle}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
              >
                {/* Image */}
                <div style={{
                  width: '70%',
                  height: '50%',
                  margin: '0 auto 0px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  
                }}>
                  <img 
                    src={item.image} 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover' 
                    }} 
                  />
                </div>
                <p style={{ 
                  fontSize: '16px', 
                  lineHeight: '1.6', 
                  color: '#333',
                  textAlign: 'center',
                  marginTop:'10px'
                }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

         {/*  3- What You'll Get as Our Franchise Partner */}
        <div style={{ background: 'white', padding: '0px 0px' }}>
          <h2 style={{ 
            textAlign: 'center', 
            fontSize: '30px', 
            marginBottom: '40px',
            backgroundColor: "black",
            color: 'white',
            padding: '20px',
          }}>
            3- What You'll Get as Our Franchise Partner
          </h2>

          <div style={{
            maxWidth: '1300px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '30px',
          }}>
            {franchiseBenefits.map((benefit, index) => (
              <div
                key={index}
                style={{
                  background: '#E4E4E4',
                  padding: '30px',
                  borderRadius: '12px',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                  position: 'relative',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer',
                  minHeight: '280px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                }}
              >
                {/* Checkmark and Number Badge */}
                <div style={{
                  position: 'absolute',
                  top: '-15px',
                  left: '-15px',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'black',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                  
                }}>
                  ✓
                </div>
                
                <div>
                  <h3 style={{ 
                    fontSize: '20px', 
                    fontWeight: '700', 
                    marginBottom: '20px',
                    color: '#011C85',
                    paddingLeft: '10px',
                    lineHeight: '1.4'
                  }}>
                    {benefit.title}
                  </h3>
                  <p style={{ 
                    fontSize: '16px', 
                    lineHeight: '1.8', 
                    color: '#333',
                    textAlign: 'left'
                  }}>
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/*  4- Who can apply ? */}
        <div style={{ background: 'white', padding: '0px 0px' }}>
          <h2 style={{ 
            textAlign: 'center', 
            fontSize: '30px', 
            marginBottom: '40px',
            backgroundColor: "black",
            color: 'white',
            padding: '20px',
          }}>
            4- Who can apply?
          </h2>

          <div style={{
            maxWidth: '1300px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px',
          }}>
            {whoCanApply.map((item, index) => (
              <div
                key={index}
                style={{
                  background: '#E4E4E4',
                  padding: '35px',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                  border: '1px solid #dee2e6',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  minHeight: '220px',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '-15px',
                  right: '-15px',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: '#011C85',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '18px',
                  fontWeight: 'bold'
                }}>
                  {index + 1}
                </div>
                
                <h3 style={{ 
                  fontSize: '20px', 
                  fontWeight: '700', 
                  marginBottom: '15px',
                  color: '#011C85'
                }}>
                  {item.title}
                </h3>
                <p style={{ 
                  fontSize: '16px', 
                  lineHeight: '1.6', 
                  color: '#333'
                }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact us - Detailed Form */}
        <div style={{ 
          padding: '0px 0px',
          marginTop: '40px'
        }}>
          <h2 style={{ 
            textAlign: 'center', 
            fontSize: '36px',
            fontWeight: '700',
            marginBottom: '50px',
            backgroundColor: "black",
            color: 'white',
            padding: '20px',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            Contact Us
          </h2>

          <form onSubmit={handleContactSubmit} style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '20px',
              marginBottom: '20px'
            }}>
              {/* First Name Field */}
              <div style={{ textAlign: 'left' }}>
                <label style={labelStyle}>
                  First name<span style={{ color: '#ff4444' }}>*</span>
                </label>
                <input 
                  name="firstName"
                  placeholder="Enter your first name" 
                  style={{
                    ...inputStyle, 
                    ...(contactTouched.firstName && contactErrors.firstName ? errorInputStyle : {})
                  }}
                  value={contactForm.firstName}
                  onChange={handleContactChange}
                  onBlur={handleContactBlur}
                />
                {contactTouched.firstName && contactErrors.firstName && (
                  <div style={errorMessageStyle}>{contactErrors.firstName}</div>
                )}
              </div>

              {/* Last Name Field */}
              <div style={{ textAlign: 'left' }}>
                <label style={labelStyle}>
                  Last name<span style={{ color: '#ff4444' }}>*</span>
                </label>
                <input 
                  name="lastName"
                  placeholder="Enter your last name" 
                  style={{
                    ...inputStyle, 
                    ...(contactTouched.lastName && contactErrors.lastName ? errorInputStyle : {})
                  }}
                  value={contactForm.lastName}
                  onChange={handleContactChange}
                  onBlur={handleContactBlur}
                />
                {contactTouched.lastName && contactErrors.lastName && (
                  <div style={errorMessageStyle}>{contactErrors.lastName}</div>
                )}
              </div>
              
              {/* Email Field */}
              <div style={{ textAlign: 'left' }}>
                <label style={labelStyle}>
                  Email<span style={{ color: '#ff4444' }}>*</span>
                </label>
                <input 
                  name="email"
                  placeholder="Enter your email" 
                  style={{
                    ...inputStyle, 
                    ...(contactTouched.email && contactErrors.email ? errorInputStyle : {})
                  }}
                  value={contactForm.email}
                  onChange={handleContactChange}
                  onBlur={handleContactBlur}
                />
                {contactTouched.email && contactErrors.email && (
                  <div style={errorMessageStyle}>{contactErrors.email}</div>
                )}
              </div>
              
              {/* Phone Field */}
              <div style={{ textAlign: 'left' }}>
  <label style={labelStyle}>
    Phone number<span style={{ color: '#ff4444' }}>*</span>
  </label>
  <div style={{ 
    position: 'relative',
    border: '2px solid #ddd',
    borderRadius: '4px',
    ...(contactTouched.phone && contactErrors.phone ? {
      borderColor: '#ff4444',
      backgroundColor: '#fff8f8'
    } : {})
  }}>
    <PhoneInput
      country={'in'}
      value={contactForm.phone}
      onChange={handleContactPhoneChange}
      inputStyle={{
        width: '100%',
        height: '48px', // Reduced to account for container border
        padding: '0 15px 0 60px',
        fontSize: '16px',
        border: 'none', // Remove internal border
        borderRadius: '0',
        color: '#333',
        backgroundColor: 'transparent',
        fontFamily: 'Arial, sans-serif',
      }}
      inputProps={{
        name: 'phone',
        required: true,
        autoComplete: 'tel',
        onBlur: () => {
          const error = validateContactField('phone', contactForm.phone);
          if (error) {
            setContactErrors(prev => ({ ...prev, phone: error }));
          }
          setContactTouched(prev => ({ ...prev, phone: true }));
        }
      }}
      containerStyle={{
        width: '100%',
        fontFamily: 'Arial, sans-serif'
      }}
      buttonStyle={{
        background: 'transparent',
        border: 'none',
        borderRight: '1px solid #ddd',
        padding: '0 10px 0 15px',
        width: '60px',
        height: '48px',
      }}
      dropdownStyle={{
        border: '1px solid #ddd',
        borderRadius: '4px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        zIndex: 9999,
        maxHeight: '300px',
        overflow: 'auto',
        backgroundColor: '#fff',
        width: '300px'
      }}
      searchStyle={{
        padding: '12px',
        margin: '0',
        borderBottom: '1px solid #ddd',
        fontSize: '14px',
        color: '#333',
        backgroundColor: '#fff'
      }}
      searchPlaceholder="Search countries..."
      enableSearch={true}
      enableAreaCodes={false}
      specialLabel=""
      countryCodeEditable={false}
      placeholder=""
      disableDropdown={false}
    />
  </div>
  {contactTouched.phone && contactErrors.phone && (
    <div style={errorMessageStyle}>{contactErrors.phone}</div>
  )}
</div>
            </div>

            {/* City Field - Full Width */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ textAlign: 'left' }}>
                <label style={labelStyle}>
                  City<span style={{ color: '#ff4444' }}>*</span>
                </label>
                <input 
                  name="city"
                  placeholder="Enter your city" 
                  style={{
                    ...inputStyle, 
                    width: '100%',
                    ...(contactTouched.city && contactErrors.city ? errorInputStyle : {})
                  }}
                  value={contactForm.city}
                  onChange={handleContactChange}
                  onBlur={handleContactBlur}
                />
                {contactTouched.city && contactErrors.city && (
                  <div style={errorMessageStyle}>{contactErrors.city}</div>
                )}
              </div>
            </div>

            {/* Message Field */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ textAlign: 'left' }}>
                <label style={labelStyle}>
                  Message
                </label>
                <textarea 
                  name="message"
                  placeholder="Enter your message (optional)" 
                  style={{
                    ...inputStyle,
                    ...textareaStyle,
                    width: '100%',
                    ...(contactTouched.message && contactErrors.message ? errorInputStyle : {})
                  }}
                  value={contactForm.message}
                  onChange={handleContactChange}
                  onBlur={handleContactBlur}
                  rows="4"
                />
                {contactTouched.message && contactErrors.message && (
                  <div style={errorMessageStyle}>{contactErrors.message}</div>
                )}
              </div>
            </div>

            {contactTouched.consent && contactErrors.consent && (
              <div style={{...errorMessageStyle, textAlign: 'left', padding: '0 10px 0 10px', marginBottom: '20px'}}>
                {contactErrors.consent}
              </div>
            )}

            {/* Submit Button */}
            <button type="submit" style={submitButtonStyle}>
              Submit
            </button>
          </form>
        </div>

       
{/* Contact Information Section - 3 Columns with Icons */}
<div style={{
  maxWidth: '1200px',
  margin: '60px auto 40px',
  padding: '0 20px'
}}>
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '40px',
    alignItems: 'start'
  }}>
    {/* Column 1: General Enquiries */}
    <div style={{ textAlign: 'center' }}>
      <div style={{
        marginBottom: '15px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '60px'
      }}>
        <img 
          src={callIcon} 
          alt="Call Icon"
          style={{
            width: '50px',
            height: '35px',
            objectFit: 'contain'
          }}
        />
      </div>
      <h3 style={{
        fontSize: '20px',
        fontWeight: '700',
        color: '#011C85',
        marginBottom: '15px'
      }}>
        General Enquiries
      </h3>
      <p style={{
        fontSize: '16px',
        lineHeight: '1.6',
        color: '#333',
        marginBottom: '15px'
      }}>
        We do projects all over the country, contact us today for more information
      </p>
      <div style={{ lineHeight: '1.8' }}>
        <div style={{ marginBottom: '8px' }}>
          <strong>Call / Whatsapp:</strong> 
          <a href="tel:+918448440556" style={{ color: '#011C85', textDecoration: 'none', marginLeft: '5px' }}>
            +918448440556
          </a>
        </div>
        <div>
          <strong>Email:</strong> 
          <a href="mailto:info@loomcrafts.com" style={{ color: '#011C85', textDecoration: 'none', marginLeft: '5px' }}>
            info@loomcrafts.com
          </a>
        </div>
      </div>
    </div>

    {/* Column 2: B2B Contacts */}
    <div style={{ textAlign: 'center' }}>
      <div style={{
        marginBottom: '15px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '60px'
      }}>
        <img 
          src={architectIcon} 
          alt="Architect Icon"
          style={{
            width: '50px',
            height: '50px',
            objectFit: 'contain'
          }}
        />
      </div>
      <h3 style={{
        fontSize: '20px',
        fontWeight: '700',
        color: '#011C85',
        marginBottom: '20px'
      }}>
        B2B / Architects / Designers
      </h3>
      <div style={{ lineHeight: '1.8' }}>
        <div style={{ marginBottom: '15px' }}>
          <div style={{ fontWeight: '600', color: '#333', marginBottom: '5px' }}>
            Mr Rahul Jindal
          </div>
          <div>
            <a href="tel:+919871122239" style={{ color: '#011C85', textDecoration: 'none' }}>
              +919871122239
            </a>
          </div>
          <div>
            <a href="mailto:rahul@loomcrafts.com" style={{ color: '#011C85', textDecoration: 'none' }}>
              rahul@loomcrafts.com
            </a>
          </div>
        </div>
        <div>
          <div style={{ fontWeight: '600', color: '#333', marginBottom: '5px' }}>
            Ms Parul Jindal
          </div>
          <div>
            <a href="tel:+919920386064" style={{ color: '#011C85', textDecoration: 'none' }}>
              +919920386064
            </a>
          </div>
          <div>
            <a href="mailto:parul@loomcrafts.com" style={{ color: '#011C85', textDecoration: 'none' }}>
              parul@loomcrafts.com
            </a>
          </div>
        </div>
      </div>
    </div>

    {/* Column 3: Head Office */}
    <div style={{ textAlign: 'center' }}>
      <div style={{
        marginBottom: '15px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '60px'
      }}>
        <img 
          src={officeIcon} 
          alt="Office Icon"
          style={{
            width: '50px',
            height: '50px',
            objectFit: 'contain'
          }}
        />
      </div>
      <h3 style={{
        fontSize: '20px',
        fontWeight: '700',
        color: '#011C85',
        marginBottom: '15px'
      }}>
        Head Office & Manufacturing Unit
      </h3>
      <div style={{
        fontSize: '16px',
        lineHeight: '1.6',
        color: '#333'
      }}>
        A-7/98 South Side GT Road<br />
        Industrial Area, Ghaziabad-201009<br />
        Uttar Pradesh, India
      </div>
    </div>
  </div>
</div>
      </div>
    </div>
  );
}

/* STYLES */
const labelStyle = {
  display: 'block',
  marginBottom: '8px',
  fontSize: '16px',
  fontWeight: '500',
  color: '#333'
};

const inputStyle = {
  padding: '15px 20px',
  fontSize: '16px',
  border: '2px solid #ddd',
  borderRadius: '4px',
  width: '100%',
  boxSizing: 'border-box',
  height: '52px',
  color: '#333',
  backgroundColor: '#fff'
};

const errorInputStyle = {
  borderColor: '#ff4444',
  backgroundColor: '#fff8f8'
};

const errorMessageStyle = {
  color: '#ff4444',
  fontSize: '14px',
  marginTop: '5px',
  textAlign: 'left'
};

const submitButtonStyle = {
  width: '100%',
  background: '#000',
  color: '#fff',
  padding: '18px',
  fontSize: '18px',
  fontWeight: '700',
  border: 'none',
  cursor: 'pointer',
  marginTop: '10px',
  borderRadius: '4px',
  transition: 'background-color 0.3s',
  marginBottom:'10px'
};

const cardStyle = {
  background: 'white',
  padding: '40px 30px 30px 30px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
  textAlign: 'center',
  position: 'relative',
  marginTop: '40px',
  marginBottom: '20px'
};

const textareaStyle = {
  height: 'auto',
  minHeight: '120px',
  resize: 'vertical',
  fontFamily: 'Arial, sans-serif',
  lineHeight: '1.5'
};

const cardNumStyle = {
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  background: '#E4E4E4',
  fontSize: '36px',
  fontWeight: 'bold',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'black',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
};

const franchiseCardStyle = {
  background: 'white',
  padding: '0px 10px',
  borderRadius: '12px',
  textAlign: 'center',
  transition: 'all 0.4s ease-out',
  cursor: 'pointer',
  minHeight: '300px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  transformStyle: 'preserve-3d',
};