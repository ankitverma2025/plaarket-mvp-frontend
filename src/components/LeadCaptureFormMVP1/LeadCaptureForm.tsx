import React, { useState } from 'react';
import './LeadCaptureForm.css';
import { BUSINESS_OPTIONS, MATERIALS_OPTIONS, COUNTRY_CODES } from './formOptions'; 
import { BASE } from '../../config'; 


/** ---- Types ---- */
type LeadPayload = {
  name: string;
  email: string;
  phone?: string;
  country_code?: string; 
  company_name?: string;
  designation?: string;
  business_type?: string;
  materials: string[];
  message?: string;
};

type Lead = LeadPayload & {
  id: number;
  created_at: string;
};


/** ---- API helper ---- */
async function createLead(payload: LeadPayload): Promise<Lead> {
  const res = await fetch(`${BASE}/api/leads/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`POST failed: ${res.status} ${text}`);
  }
  return res.json() as Promise<Lead>;
}

const LeadCaptureForm: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validation rules for all fields
  const validate = (name: string, value: string) => {
    let message = '';
    switch (name) {
      case 'fullName':
        if (!value.trim()) message = 'Full Name is required';
        break;
      case 'email':
        if (!value.trim()) {
          message = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          message = 'Enter a valid email address';
        }
        break;
      case 'phone':
        if (value && !/^[0-9+\-\s()]{7,20}$/.test(value)) {
          message = 'Enter a valid phone number';
        }
        break;
      case 'companyName':
        if (!value.trim()) message = 'Company Name is required';
        break;
      case 'designation':
        if (!value.trim()) message = 'Designation is required';
        break;
      case 'businessType':
        if (!value) message = 'Please select your business type';
        break;
      case 'materials':
        if (!value) message = 'Please select a material';
        break;
      default:
        break;
    }
    return message;
  };

  const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;

  // Special case for multi-select "materials"
  if (name === 'materials') {
    const count = (e.target as HTMLSelectElement).selectedOptions?.length ?? 0;
    setErrors((prev) => ({ ...prev, materials: count > 0 ? '' : 'Please select at least one material' }));
    return;
  }

  // Default single-value behavior
  setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
};

console.log('API BASE =', BASE);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

// debug code block
console.group('FormData debug');
Array.from(formData.entries()).forEach(([k, v]) => console.log(k, v));
console.groupEnd();




    // Final validation before sending
    const newErrors: Record<string, string> = {};
    formData.forEach((value, key) => {
      newErrors[key] = validate(key, String(value ?? ''));
    });
    setErrors(newErrors);
    if (Object.values(newErrors).some((msg) => msg)) return;

    // Normalize "materials" to an array (works for single-select too)
    const materials = formData.getAll('materials').map(String);

    // Build payload to match Django model fields exactly
    const payload: LeadPayload = {
      name: String(formData.get('fullName') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''), // number only
      country_code: String(formData.get('country_code') || ''),// ← NEW
      company_name: String(formData.get('companyName') || ''),
      designation: String(formData.get('designation') || ''),
      business_type: String(formData.get('businessType') || ''),
      materials: formData.getAll('materials').map(String),
      // No message field in the form; send empty unless you add a textarea named "message"
      message: String(formData.get('message') || ''),
    };

    try {
      const created = await createLead(payload);
      console.log('Lead created:', created);
      setFormSubmitted(true);
      form.reset();
      setErrors({});
    } catch (err: any) {
      console.error('Submit failed:', err);
      alert(err.message || 'Network error. Please try again later.');
    }
  };


  return (
    <section id="signup" className="signup-section">
      <div className="container">
        <h2 className="section-title">Ready to Get Started?</h2>

        {formSubmitted ? (
          <div className="thank-you-message">
            <h3 className="thank-you-title">🎉 Thank You!</h3>
            <p className="thank-you-text">
              Your submission has been received. A member of our team will be in
              touch with you shortly to learn more about your needs.
            </p>
            <button
              onClick={() => setFormSubmitted(false)}
              className="submit-button"
              type="button"
            >
              Submit another form
            </button>
          </div>
        ) : (
          <form className="signup-form" onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              onChange={handleChange}
              required
              className={`form-input ${errors.fullName ? 'error' : ''}`}
            />
            {errors.fullName && (
              <small className="error-text">{errors.fullName}</small>
            )}

            <input
              type="email"
              name="email"
              placeholder="Work Email"
              onChange={handleChange}
              required
              className={`form-input ${errors.email ? 'error' : ''}`}
            />
            {errors.email && (
              <small className="error-text">{errors.email}</small>
            )}

            <input
              type="text"
              name="companyName"
              placeholder="Company Name"
              onChange={handleChange}
              required
              className={`form-input ${errors.companyName ? 'error' : ''}`}
            />
            {errors.companyName && (
              <small className="error-text">{errors.companyName}</small>
            )}
          {/* Country code + phone */}
            <div className="phone-row">
              <select
                name="country_code"
                defaultValue="+91"
                onChange={handleChange}
                className="form-input phone-code"
                aria-label="Country code"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                onChange={handleChange}
                className={`form-input phone-number ${errors.phone ? 'error' : ''}`}
              />
            </div>
            {errors.phone && <small className="error-text">{errors.phone}</small>}


            <input
              type="text"
              name="designation"
              placeholder="Designation"
              onChange={handleChange}
              required
              className={`form-input ${errors.designation ? 'error' : ''}`}
            />
            {errors.designation && (
              <small className="error-text">{errors.designation}</small>
            )}

           <select
              name="businessType"
              onChange={handleChange}
              required
              className={`form-input ${errors.businessType ? 'error' : ''}`}
              defaultValue=""
            >
              <option value="" disabled>Nature of Business</option>
              {BUSINESS_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.businessType && (
              <small className="error-text">{errors.businessType}</small>
            )}

            {/* supports multiple select without code changes */}
            <select
              name="materials"
              multiple          // ← enables multi-select
              size={5}          // ← shows 5 rows; tweak as you like
              onChange={handleChange}
              required
              className={`form-input ${errors.materials ? 'error' : ''}`}
              defaultValue=""
            >
              <option value="" disabled>
                Materials You're Interested In
              </option>
              {MATERIALS_OPTIONS.map((material) => (
                <option key={material} value={material}>
                  {material}
                </option>
              ))}
            </select>
              {errors.materials && (
                <small className="error-text">{errors.materials}</small>)}
              <small className="help-text">Tip: Hold Ctrl/⌘ or Shift to select multiple.</small>
              
              {/* New: message textarea (optional) */}
            <textarea
              name="message"
              placeholder="Tell us a bit about your requirement (optional)"
              onChange={handleChange}
              className="form-input"
              rows={4}
            />

            <button type="submit" className="submit-button">
              Submit and Join
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default LeadCaptureForm;
