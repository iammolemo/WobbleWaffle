# Wobble Waffle - Complete Application Documentation

## Table of Contents
1. [Application Overview](#application-overview)
2. [Technical Architecture](#technical-architecture)
3. [Features & Functionality](#features--functionality)
4. [Database Structure](#database-structure)
5. [Email Integration](#email-integration)
6. [How to Make Changes](#how-to-make-changes)
7. [Publishing & Deployment](#publishing--deployment)
8. [Troubleshooting](#troubleshooting)

---

## Application Overview

### What is Wobble Waffle?
Wobble Waffle is a professional marketing website for a mobile waffle cart business operating in South Africa. The website serves as the primary online presence for the business, showcasing menu offerings, services, and providing a direct booking channel for potential customers.

### Business Purpose
- **Attract customers** at markets, school events, and corporate gatherings
- **Display menu** with pricing and customization options
- **Enable bookings** through an integrated contact form
- **Build credibility** through professional online presence

### Target Audience
- Event organizers (schools, corporate events, private parties)
- Market visitors and food enthusiasts
- Potential B2B clients seeking catering services

---

## Technical Architecture

### Technology Stack

**Frontend:**
- **React 18** - Modern JavaScript framework for building user interfaces
- **TypeScript** - Type-safe development for fewer bugs
- **Vite** - Lightning-fast development and build tool
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Shadcn/ui** - High-quality, accessible UI component library
- **Framer Motion** - Smooth animations and scroll effects
- **Wouter** - Lightweight client-side routing

**Backend:**
- **Express.js** - Web application server framework
- **Node.js** - JavaScript runtime environment
- **TypeScript** - Type-safe server-side code

**Database:**
- **PostgreSQL** - Robust relational database (Neon serverless)
- **Drizzle ORM** - Type-safe database operations
- **WebSocket support** - Real-time database connections

**Email Service:**
- **Resend API** - Transactional email service
- **Automated notifications** - Business alerts and customer confirmations

### Application Structure

```
wobble-waffle/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Menu.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── Footer.tsx
│   │   ├── pages/            # Page components
│   │   ├── lib/              # Utilities and helpers
│   │   └── App.tsx           # Main application component
│
├── server/                    # Backend Express application
│   ├── routes.ts             # API endpoints
│   ├── db.ts                 # Database configuration
│   ├── email.ts              # Email sending logic
│   └── index.ts              # Server entry point
│
├── shared/                    # Shared code between frontend/backend
│   └── schema.ts             # Database schema and types
│
└── attached_assets/          # Static images and media
```

---

## Features & Functionality

### 1. Navigation Bar
- **Fixed position** at top of page
- **Smooth scrolling** to all sections
- **Responsive design** for mobile and desktop
- **Links:** Home, Our Story, Menu, Services, Contact

### 2. Hero Section
- **Eye-catching banner** with business branding
- **Call-to-action** encouraging visitor engagement
- **Professional imagery** showcasing the waffle cart

### 3. About Section ("Our Story")
- **Business introduction** and mission statement
- **Brand personality** highlighting quality and service
- **Visual appeal** with animations on scroll

### 4. Menu Section
**Waffle Options (4 items):**
1. **Classic Belgian** - R65
2. **Chocolate Delight** - R75
3. **Berry Bliss** - R85
4. **Build Your Own** - From R45

**Customization Options:**
- **Sauces & Spreads:** Chocolate Sauce, White Chocolate Sauce, Caramel Sauce, Maple Syrup, Honey
- **Sweet Toppings:** Fresh strawberries, blueberries, banana slices, whipped cream, ice cream
- **Extras:** Chocolate chips, crushed nuts, powdered sugar

**Features:**
- Grid layout displaying all options
- Individual pricing for each item
- Placeholder images (replaceable with actual photos)
- Responsive design for all screen sizes

### 5. Services Section
**Event Types Offered:**
1. **Markets** - Regular appearances at local markets
2. **School Events** - Fundraisers and celebrations
3. **Corporate Events** - Team building and client entertainment
4. **Private Parties** - Birthdays, weddings, special occasions

**Features:**
- Service cards with icons and descriptions
- "Book Us Now" button linking to contact form
- Visual appeal with hover effects

### 6. Contact Form
**Form Fields:**
- Name (required)
- Email (required)
- Phone Number (required)
- Event Type (dropdown: School Event, Corporate Event, Markets, Private Party, Other)
- Event Date (optional)
- Message (required)

**Functionality:**
- **Form validation** ensures all required fields are filled
- **Database storage** saves all inquiries
- **Email notifications:**
  - Business notification sent to wobblewaffles@outlook.com
  - Customer confirmation sent to submitter's email
- **Success message** displayed after submission
- **Form reset** after successful submission

### 7. Footer
**Contact Information:**
- Email: wobblewaffles@outlook.com
- Phone: +27 73 368 1722
- Location: South Africa

**Social Media Links:**
- Instagram: @wobblewaffle
- TikTok
- WhatsApp: Direct messaging button

### 8. WhatsApp Integration
- **Floating button** on right side of screen
- **Direct messaging** to business WhatsApp (+27733681722)
- **Always accessible** across all sections

---

## Database Structure

### Tables

#### 1. Contact Inquiries
Stores all customer booking requests and inquiries.

**Fields:**
- `id` - Unique identifier (auto-generated)
- `name` - Customer name
- `email` - Customer email address
- `phone` - Customer phone number
- `eventType` - Type of event (school, corporate, market, private, other)
- `eventDate` - Requested event date (optional)
- `message` - Customer's message/requirements
- `createdAt` - Timestamp of submission

**Purpose:** Track all customer inquiries for follow-up and record-keeping

#### 2. Testimonials
Stores customer reviews and feedback (for future use).

**Fields:**
- `id` - Unique identifier
- `name` - Reviewer name
- `rating` - Star rating
- `review` - Review text
- `eventType` - Type of event attended
- `isVisible` - Whether to display on website
- `createdAt` - Timestamp

**Purpose:** Build social proof and credibility

#### 3. Events
Tracks upcoming public appearances (for future use).

**Fields:**
- `id` - Unique identifier
- `title` - Event name
- `location` - Event venue
- `eventDate` - Date of event
- `startTime` - Event start time
- `endTime` - Event end time
- `description` - Event details
- `isActive` - Whether to display on website

**Purpose:** Inform customers where to find the waffle cart

#### 4. Users
System administration table (for future use).

**Fields:**
- `id` - Unique identifier
- `username` - Admin username
- `password` - Hashed password

**Purpose:** Secure admin access for managing content

### Database Operations

**Viewing Inquiries:**
```sql
SELECT * FROM contact_inquiries ORDER BY created_at DESC;
```

**Counting Inquiries:**
```sql
SELECT COUNT(*) FROM contact_inquiries;
```

**Filtering by Event Type:**
```sql
SELECT * FROM contact_inquiries WHERE event_type = 'private';
```

---

## Email Integration

### How It Works

The application uses **Resend** email service to send transactional emails.

**When a customer submits the contact form:**

1. **Inquiry is saved** to the database
2. **Two emails are sent:**
   - **Business Notification** → wobblewaffles@outlook.com
     - Contains customer details and message
     - Subject: "New Contact Inquiry from [Customer Name]"
   
   - **Customer Confirmation** → Customer's email
     - Thanks them for contacting
     - Confirms receipt of their inquiry
     - Includes business contact details

### Email Configuration

**Requirements:**
- Resend account (resend.com)
- Verified "from" email address or domain

**Setup Steps:**
1. Log into Resend dashboard
2. Verify a domain OR use test email: `onboarding@resend.dev`
3. Configure Resend connector in Replit:
   - Go to replit.com/integrations
   - Find Resend
   - Set "From Email" to verified address

**Important Notes:**
- Cannot send FROM Outlook/Gmail addresses
- Emails TO any address work fine
- Test mode uses: `onboarding@resend.dev`
- Production should use custom domain (e.g., noreply@wobblewaffle.co.za)

### Email Templates

**Business Notification:**
```
Subject: New Contact Inquiry from [Customer Name]

New Contact Inquiry

Name: [Customer Name]
Email: [Customer Email]
Phone: [Customer Phone]

Message:
[Customer Message]
```

**Customer Confirmation:**
```
Subject: Thank you for contacting Wobble Waffle!

Thank You for Your Inquiry!

Hi [Customer Name],

Thank you for reaching out to Wobble Waffle! We've received 
your message and will get back to you within 24 hours.

Your inquiry details:
[Customer Message]

Looking forward to making your event delicious!

The Wobble Waffle Team
📞 +27 73 368 1722
📧 wobblewaffles@outlook.com
```

---

## How to Make Changes

### Updating Menu Items

**Location:** `client/src/components/Menu.tsx`

**Change Prices:**
```typescript
const waffles = [
  {
    name: "Classic Belgian",
    price: "R65",  // ← Change price here
    ...
  }
];
```

**Add/Remove Waffles:**
```typescript
const waffles = [
  // Add new waffle object here:
  {
    name: "New Waffle",
    description: "Description here",
    price: "R80",
    priceType: "Fully Loaded",
    image: "image-url-here"
  }
];
```

**Update Sauces/Toppings:**
```typescript
const toppings = {
  sauces: [
    { name: "New Sauce", price: "R10" }  // Add new items
  ]
};
```

### Updating Services

**Location:** `client/src/components/Services.tsx`

**Modify Service Cards:**
```typescript
const services = [
  {
    icon: FaStore,           // Icon component
    title: "Service Name",   // Service title
    description: "Details",  // Service description
    color: "bg-primary"      // Background color
  }
];
```

### Updating Contact Information

**Footer Email/Phone:**
**Location:** `client/src/components/Footer.tsx`

```typescript
// Update email
<a href="mailto:newemail@example.com">
  newemail@example.com
</a>

// Update phone
<a href="tel:+27XXXXXXXXX">
  +27 XX XXX XXXX
</a>
```

**WhatsApp Number:**
**Location:** `client/src/components/Footer.tsx` and `client/src/components/Hero.tsx`

```typescript
href="https://wa.me/27XXXXXXXXX"  // Change number here
```

### Updating Images

**Menu Images:**
1. Save your new image to `attached_assets/` folder
2. In `client/src/components/Menu.tsx`:
```typescript
image: "@assets/your-image.jpg"  // Reference your image
```

**Other Images:**
- Import: `import imagePath from "@assets/image-name.jpg"`
- Use: `<img src={imagePath} alt="description" />`

### Changing Colors/Theme

**Location:** `client/src/index.css`

**Update Color Variables:**
```css
:root {
  --primary: 350 89% 60%;      /* Pink color */
  --secondary: 340 75% 88%;    /* Light pink */
  --background: 30 40% 98%;    /* Cream background */
  /* Adjust HSL values to change colors */
}
```

---

## Publishing & Deployment

### How Publishing Works

**Development vs Production:**
- **Development** (this editor): Where you make changes
- **Production** (published site): Live website visitors see

**Publishing Process:**
1. Make changes in the editor
2. Test locally to ensure everything works
3. Click "Publish" or "Deploy" button
4. Replit creates a snapshot and deploys it
5. Live site updates with your changes

**Important Notes:**
- Published site is **separate** from development
- Changes here **don't automatically** update live site
- Must **republish** to push updates live
- Can publish **unlimited times**

### Publishing Steps

1. **Review Your Changes**
   - Test contact form
   - Check all links work
   - Verify menu displays correctly
   - Ensure mobile responsiveness

2. **Publish the Application**
   - Click publish button in Replit
   - Wait for deployment to complete
   - Replit provides a live URL

3. **Access Your Live Site**
   - URL format: `projectname.replit.app`
   - Share this URL with customers
   - Optionally add custom domain later

### Custom Domain (Optional)

**To use your own domain (e.g., wobblewaffle.co.za):**
1. Purchase domain from registrar
2. In Replit deployment settings, add custom domain
3. Update DNS records at your registrar
4. Wait for DNS propagation (24-48 hours)

---

## Troubleshooting

### Contact Form Issues

**Problem: Form submission shows error**
- Check database connection is active
- Verify all required fields are filled
- Check browser console for errors

**Problem: Emails not received**
- Verify Resend connector is configured
- Check "From Email" is set to verified address
- Look in spam/junk folder
- Confirm Resend API key is valid

**Problem: Success message not showing**
- Check browser console for JavaScript errors
- Verify toast notification system is working
- Ensure form validation passes

### Database Issues

**Problem: Cannot connect to database**
- Verify DATABASE_URL environment variable exists
- Check Neon database is provisioned
- Restart the application server

**Problem: Missing data**
- Run: `npm run db:push` to sync schema
- Check table exists: `SELECT * FROM contact_inquiries;`
- Verify database connection in Replit

### Email Issues

**Problem: Emails going to spam**
- Use verified domain instead of test email
- Add SPF/DKIM records to domain
- Request recipients whitelist your sender address

**Problem: "From" email not configured**
- Go to replit.com/integrations
- Find Resend, set "From Email" to: `onboarding@resend.dev`
- Or verify custom domain in Resend dashboard

### Display Issues

**Problem: Images not loading**
- Verify image files exist in `attached_assets/`
- Check import path uses `@assets/` prefix
- Ensure Vite alias is configured correctly

**Problem: Styles not applying**
- Check Tailwind classes are correct
- Verify `index.css` is imported
- Clear browser cache and reload

### Performance Issues

**Problem: Slow loading**
- Optimize images (compress, resize)
- Check for large dependencies
- Monitor API response times

**Problem: Form submission slow**
- Email sending is now non-blocking
- Database inserts are fast
- Check network connection

---

## Key Commands Reference

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run check        # Type check code
```

### Database
```bash
npm run db:push      # Sync schema to database
npm run db:push --force  # Force sync (if warnings)
```

### Useful SQL Queries
```sql
-- View all inquiries
SELECT * FROM contact_inquiries ORDER BY created_at DESC;

-- Count inquiries by type
SELECT event_type, COUNT(*) FROM contact_inquiries GROUP BY event_type;

-- Recent inquiries (last 7 days)
SELECT * FROM contact_inquiries 
WHERE created_at >= NOW() - INTERVAL '7 days';
```

---

## Business Contact Information

**Email:** wobblewaffles@outlook.com  
**Phone:** +27 73 368 1722  
**WhatsApp:** +27 73 368 1722  
**Instagram:** @wobblewaffle  

**Location:** South Africa  
**Services:** Markets, School Events, Corporate Events, Private Parties

---

## Technical Support

**For Technical Issues:**
- Check this documentation first
- Review error messages in browser console
- Check server logs in Replit
- Verify all environment variables are set

**Environment Variables:**
- `DATABASE_URL` - PostgreSQL connection string
- `REPLIT_CONNECTORS_HOSTNAME` - Resend connector
- `SESSION_SECRET` - Session encryption key

**File Locations:**
- Frontend code: `client/src/`
- Backend code: `server/`
- Database schema: `shared/schema.ts`
- Email logic: `server/email.ts`
- Routing: `server/routes.ts`

---

## Future Enhancements

**Potential Features to Add:**
1. **Admin Dashboard**
   - View and manage inquiries
   - Respond to customers
   - Update menu items via UI

2. **Testimonials Display**
   - Show customer reviews on homepage
   - Rating system
   - Photo uploads

3. **Events Calendar**
   - Display upcoming market appearances
   - Location map integration
   - Event notifications

4. **Online Ordering**
   - Pre-order for pickup
   - Payment integration (Stripe/PayFast)
   - Order tracking

5. **Analytics**
   - Track visitor engagement
   - Conversion metrics
   - Popular menu items

---

## Summary

Wobble Waffle is a modern, professional web application built with industry-standard technologies. It provides a complete online presence for the mobile waffle cart business, featuring:

✅ **Responsive Design** - Works on all devices  
✅ **Contact Management** - Database-backed inquiry system  
✅ **Email Notifications** - Automated business and customer emails  
✅ **Easy Maintenance** - Simple to update menu and content  
✅ **Scalable Architecture** - Ready for future features  
✅ **Professional UI** - Beautiful, animated user experience  

The application successfully bridges the gap between the mobile waffle cart business and potential customers, providing an easy way to showcase offerings and capture bookings.

---

*Documentation Last Updated: October 2025*
*Application Version: 1.0*
