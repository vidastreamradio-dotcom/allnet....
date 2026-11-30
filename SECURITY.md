# Security Policy

Thank you for helping keep Allnetts (allnetts.com) and its users safe. This policy covers the Allnetts web application, its backend API, and related services.

## Supported Versions

Allnetts is a continuously deployed web platform. Only the version currently running in production receives security updates.

| Version / Branch                 | Supported          |
| -------------------------------- | ------------------ |
| `main` (live production)         | :white_check_mark: |
| Older commits, forks, or branches | :x:                |

## Scope

**In scope**
- The public website (allnetts.com) and rate card pages
- Marketer and admin dashboards, including authentication and access control
- The backend API and its endpoints
- File and video uploads, submission tracking, and quote request flows
- Our use of third-party services (Firebase, MongoDB, Vercel, Render) where the issue is caused by our configuration

**Out of scope**
- Vulnerabilities in third-party platforms themselves (report these to the vendor)
- Denial-of-service or load testing
- Social engineering, phishing, or physical attacks against staff
- Spam, or issues requiring a rooted or jailbroken device
- Findings from automated scanners with no demonstrated impact

## Reporting a Vulnerability

Please **do not open a public GitHub issue** for security problems.

Report privately using either option:

1. **GitHub private reporting:** use the "Report a vulnerability" button under the repository's **Security** tab.
2. **Email:** [security contact email, e.g. security@allnetts.com]

Please include:
- A clear description of the issue and its potential impact
- Steps to reproduce (URLs, requests, screenshots, or a short video)
- Any proof-of-concept code, kept minimal and non-destructive
- Your preferred name or handle for credit (optional)

## What to Expect

| Stage                        | Timeline                          |
| ---------------------------- | --------------------------------- |
| Acknowledgement of your report | Within 3 business days          |
| Initial assessment and severity | Within 7 days                  |
| Status updates               | At least every 7 days until resolved |
| Fix for critical/high issues | Target within 30 days             |

**If accepted:** we will confirm the vulnerability, work on a fix, deploy it to production, and let you know once it is resolved. With your permission, we will credit you.

**If declined:** we will explain why, for example if it is out of scope, not reproducible, or intended behaviour. You are welcome to follow up with more information.

## Responsible Disclosure

We ask that you:
- Give us reasonable time to fix the issue before sharing it publicly
- Avoid accessing, modifying, or deleting data that is not your own
- Stop testing and report immediately if you encounter personal or sensitive data
- Avoid actions that degrade service for other users

We will not pursue legal action against researchers who act in good faith and follow this policy.

## Security Practices

- Secrets and credentials are stored in environment variables, never committed to the repository
- Database and storage access is restricted by authentication and security rules
- Admin and marketer areas require authenticated login
- Dependencies are reviewed and updated regularly
