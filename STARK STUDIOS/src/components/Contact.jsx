import React, { useState } from 'react';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    const formspreeId = import.meta.env.VITE_FORMSPREE_ID;

    // Simulate submission during testing if environment key is missing
    if (!formspreeId) {
      setIsSubmitting(true);
      setError(null);
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      }, 1000);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message
        })
      });

      if (response.ok) {
        setSubmitted(true);
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit form. Please check your credentials.");
      }
    } catch (err) {
      setError(err.message || "Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="connect-matrix" style={styles.contactSection}>
      <div style={styles.headerBlock}>
        <h2 style={styles.sectionTitle}>GET IN TOUCH // Contact</h2>
        <p style={styles.sectionSubtitle}>Have a project idea, a job opening, or just want to say hello? Drop me a message below.</p>
      </div>

      <div style={styles.layoutSplit}>
        {/* LEFT COLUMN: INFO BLOCK */}
        <div style={styles.leftInfoBlock}>
          <h3 style={styles.infoHeadline}>Let's Build Something</h3>
          <p style={styles.infoText}>
            I am currently open for full-time frontend engineering opportunities, contract projects, 
            and collaborative web development design ventures.
          </p>
          <div style={styles.terminalStatus}>
            <span style={styles.pulseDot}></span> STATUS: AVAILABLE FOR WORK
          </div>
        </div>

        {/* RIGHT COLUMN: CONTACT FORM */}
        <div style={styles.formBlock}>
          <form onSubmit={handleSubmit} style={styles.formContainer}>
            <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>YOUR NAME:</label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                style={styles.brutalInput}
                placeholder="e.g. John Doe"
                disabled={isSubmitting}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>YOUR EMAIL:</label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                style={styles.brutalInput}
                placeholder="e.g. john@example.com"
                disabled={isSubmitting}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>YOUR MESSAGE:</label>
              <textarea
                rows="4"
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                style={{ ...styles.brutalInput, resize: 'none' }}
                placeholder="Tell me about your project..."
                disabled={isSubmitting}
              />
            </div>

            <button 
              type="submit" 
              className="brutal-btn" 
              style={{
                ...styles.submitBtn,
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? 'not-allowed' : 'pointer'
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'SENDING...' : 'Send Message ↗'}
            </button>
          </form>

          {/* ERROR STATUS BLOCK */}
          {error && (
            <div style={styles.errorToast}>
              ⚠️ ERROR: {error}
            </div>
          )}

          {/* SUCCESS STATUS NOTIFICATION MODULE */}
          {submitted && (
            <div style={styles.successToast}>
              ✦ MESSAGE RECEIVED! THANK YOU. I WILL GET BACK TO YOU SOON.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// --- Structural Layout Rules Matrix ---
const styles = {
  contactSection: {
    padding: '32px 0 80px 0',
    width: '100%',
    boxSizing: 'border-box',
  },
  headerBlock: {
    borderLeft: 'var(--border-thick)',
    paddingLeft: '16px',
    marginBottom: '32px',
  },
  sectionTitle: {
    fontSize: 'var(--text-h1)',
    color: 'var(--theme-text)',
  },
  sectionSubtitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-small)',
    color: 'var(--theme-text)',
    marginTop: '4px',
  },
  layoutSplit: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '32px',
    width: '100%',
  },
  leftInfoBlock: {
    flex: '1 1 300px',
    backgroundColor: 'var(--theme-text)',
    color: 'var(--theme-bg)',
    padding: '32px',
    border: 'var(--border-thick)',
    boxShadow: 'var(--shadow-primary)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '280px',
    boxSizing: 'border-box',
  },
  infoHeadline: {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-h2)',
    fontWeight: '900',
    letterSpacing: '-0.01em',
  },
  infoText: {
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    lineHeight: '1.5',
    opacity: 0.9,
    margin: '16px 0',
  },
  terminalStatus: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.8rem',
    letterSpacing: '0.05em',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  pulseDot: {
    width: '8px',
    height: '8px',
    backgroundColor: '#00FF66',
    borderRadius: '50%',
    display: 'inline-block',
  },
  formBlock: {
    flex: '2 1 500px',
    position: 'relative',
    boxSizing: 'border-box',
  },
  formContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  inputLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    color: 'var(--theme-text)',
  },
  brutalInput: {
    width: '100%',
    padding: '12px',
    border: 'var(--border-thin)',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    backgroundColor: 'var(--theme-card-bg)',
    color: 'var(--theme-text)',
    boxSizing: 'border-box',
    outline: 'none',
  },
  submitBtn: {
    alignSelf: 'flex-start',
    backgroundColor: 'var(--theme-secondary)',
    boxShadow: 'var(--shadow-secondary)',
    marginTop: '8px',
  },
  successToast: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'var(--theme-primary)',
    color: '#000000',
    border: 'var(--border-thick)',
    boxShadow: 'var(--shadow-primary)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'var(--font-display)',
    fontWeight: '900',
    fontSize: '1.1rem',
    textAlign: 'center',
    padding: '24px',
    boxSizing: 'border-box',
    animation: 'fadeInFast 0.2s ease forwards',
  },
  errorToast: {
    marginTop: '16px',
    backgroundColor: '#FF3333',
    color: '#ffffff',
    border: 'var(--border-thin)',
    padding: '12px',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.8rem',
    fontWeight: 'bold',
  }
};

export default Contact;