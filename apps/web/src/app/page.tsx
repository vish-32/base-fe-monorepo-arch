'use client';

import { useState } from 'react';
import { Button, Input, Card } from '@repo/ui';
import { formatDate, formatCurrency } from '@repo/utils';
import styles from './page.module.scss';

/**
 * Web App Home Page
 * 
 * Demonstrates usage of shared components from @repo/ui and utilities from @repo/utils.
 * This page showcases the component library in action within the public-facing web app.
 */
export default function HomePage() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple email validation
    if (!email.includes('@')) {
      setEmailError('Please enter a valid email address');
      return;
    }
    
    setEmailError('');
    alert(`Subscribed with email: ${email}`);
  };

  return (
    <main className={styles.page}>
      <div className="container">
        {/* Hero Section */}
        <section className={styles.hero}>
          <h1 className={styles.title}>Welcome to Web App</h1>
          <p className={styles.subtitle}>
            A production-ready Next.js application using shared components from our monorepo
          </p>
        </section>

        {/* Component Showcase */}
        <section className="section">
          <h2 className={styles.sectionTitle}>Shared Components Demo</h2>
          
          <div className={styles.grid}>
            {/* Button Variants Card */}
            <Card title="Button Variants" subtitle="Multiple styles and sizes">
              <div className={styles.buttonGroup}>
                <Button variant="primary" size="sm">
                  Primary Small
                </Button>
                <Button variant="primary" size="md">
                  Primary Medium
                </Button>
                <Button variant="secondary" size="md">
                  Secondary
                </Button>
                <Button variant="outline" size="md">
                  Outline
                </Button>
                <Button variant="ghost" size="md">
                  Ghost
                </Button>
              </div>
            </Card>

            {/* Form Example Card */}
            <Card title="Newsletter Signup" subtitle="Using shared Input component">
              <form onSubmit={handleSubmit} className={styles.form}>
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={emailError}
                  helperText="We'll never share your email"
                  fullWidth
                />
                <Button variant="primary" type="submit" fullWidth>
                  Subscribe
                </Button>
              </form>
            </Card>

            {/* Utilities Demo Card */}
            <Card title="Shared Utilities" subtitle="Formatters from @repo/utils" hoverable>
              <div className={styles.utilsDemo}>
                <div className={styles.utilItem}>
                  <strong>Today's Date:</strong>
                  <span>{formatDate(new Date())}</span>
                </div>
                <div className={styles.utilItem}>
                  <strong>Price:</strong>
                  <span>{formatCurrency(1234.56)}</span>
                </div>
                <div className={styles.utilItem}>
                  <strong>Euro Price:</strong>
                  <span>{formatCurrency(999.99, 'EUR', 'de-DE')}</span>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Architecture Info */}
        <section className="section">
          <Card 
            title="Monorepo Architecture" 
            subtitle="Clean code reuse across applications"
            padding="lg"
          >
            <p className={styles.architectureText}>
              This page demonstrates how the <strong>web</strong> app consumes shared components 
              from <code>@repo/ui</code> and utilities from <code>@repo/utils</code>. 
              The same components are used in the <strong>admin</strong> app, ensuring 
              consistency and reducing code duplication.
            </p>
          </Card>
        </section>
      </div>
    </main>
  );
}
