'use client';

import { useState } from 'react';
import { Button, Input, Card } from '@repo/ui';
import { formatDate, debounce } from '@repo/utils';
import styles from './page.module.scss';

/**
 * Admin Dashboard Home Page
 * 
 * Demonstrates usage of the same shared components from @repo/ui in a different context.
 * This showcases how components can be reused across different applications in the monorepo.
 */
export default function AdminPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [username, setUsername] = useState('');
  const [usernameError, setUsernameError] = useState('');

  // Debounced search handler using shared utility
  const handleSearch = debounce((query: string) => {
    console.log('Searching for:', query);
  }, 300);

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (username.length < 3) {
      setUsernameError('Username must be at least 3 characters');
      return;
    }
    
    setUsernameError('');
    alert(`User created: ${username}`);
    setUsername('');
  };

  return (
    <main className={styles.page}>
      <div className="container">
        {/* Header */}
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Admin Dashboard</h1>
            <p className={styles.subtitle}>
              Manage your application using shared components
            </p>
          </div>
          <div className={styles.headerActions}>
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                handleSearch(e.target.value);
              }}
            />
            <Button variant="primary">New Item</Button>
          </div>
        </header>

        {/* Stats Grid */}
        <section className="section">
          <div className={styles.statsGrid}>
            <Card padding="md">
              <div className={styles.stat}>
                <h3 className={styles.statValue}>1,234</h3>
                <p className={styles.statLabel}>Total Users</p>
              </div>
            </Card>
            <Card padding="md">
              <div className={styles.stat}>
                <h3 className={styles.statValue}>567</h3>
                <p className={styles.statLabel}>Active Sessions</p>
              </div>
            </Card>
            <Card padding="md">
              <div className={styles.stat}>
                <h3 className={styles.statValue}>89%</h3>
                <p className={styles.statLabel}>Uptime</p>
              </div>
            </Card>
            <Card padding="md">
              <div className={styles.stat}>
                <h3 className={styles.statValue}>42</h3>
                <p className={styles.statLabel}>Pending Tasks</p>
              </div>
            </Card>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="section">
          <div className={styles.contentGrid}>
            {/* User Management Card */}
            <Card 
              title="Create New User" 
              subtitle="Add a user to the system"
              padding="lg"
            >
              <form onSubmit={handleCreateUser} className={styles.form}>
                <Input
                  label="Username"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  error={usernameError}
                  fullWidth
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="user@example.com"
                  fullWidth
                />
                <div className={styles.formActions}>
                  <Button variant="outline" type="button">
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit">
                    Create User
                  </Button>
                </div>
              </form>
            </Card>

            {/* Recent Activity Card */}
            <Card 
              title="Recent Activity" 
              subtitle={`Last updated: ${formatDate(new Date())}`}
              padding="lg"
            >
              <div className={styles.activityList}>
                {[
                  'User john@example.com logged in',
                  'New order #1234 created',
                  'System backup completed',
                  'Settings updated by admin',
                ].map((activity, index) => (
                  <div key={index} className={styles.activityItem}>
                    <span className={styles.activityDot} />
                    <span>{activity}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* Architecture Info */}
        <section className="section">
          <Card 
            title="Shared Component Architecture" 
            subtitle="Code reuse in action"
            padding="lg"
          >
            <p className={styles.infoText}>
              This admin dashboard uses the <strong>exact same components</strong> as the web app, 
              imported from <code>@repo/ui</code>. The Button, Input, and Card components are 
              styled consistently using shared SCSS design tokens. Utilities like{' '}
              <code>formatDate</code> and <code>debounce</code> from <code>@repo/utils</code>{' '}
              provide common functionality across both applications.
            </p>
            <div className={styles.buttonGroup}>
              <Button variant="primary" size="sm">Small</Button>
              <Button variant="secondary" size="md">Medium</Button>
              <Button variant="outline" size="lg">Large</Button>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
