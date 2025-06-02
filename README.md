# Riya Mishra - Animated Portfolio Website

A beautiful, modern, and fully animated portfolio website for Riya Mishra, an IT Engineer and Data Science enthusiast from Kathmandu, Nepal.

## ✨ Features

- **Smooth Animations**: Built with Framer Motion for fluid, professional animations
- **Responsive Design**: Mobile-first approach that works on all devices
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Interactive Navigation**: Smooth scroll navigation with active section highlighting
- **Modern UI**: Clean, gradient-based design with subtle animations
- **Accessibility**: Follows WCAG guidelines with proper focus states and reduced motion support
- **Functional Contact Form**: Full API integration with email service support

## 🚀 Tech Stack

- **Frontend**: Next.js 15+ with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Themes**: next-themes
- **API**: Next.js API Routes
- **Email**: Multiple service integrations available

## 📱 Sections

1. **Hero Section**: Animated name reveal with typewriter effect for roles
2. **About Section**: Personal story with educational background and experience
3. **Skills Section**: Animated progress bars and tech stack showcase
4. **Contact Section**: Functional contact form with API integration

## 🎯 Highlights

- **25 years old** IT Engineer from **Kathmandu, Nepal**
- **Bachelor of Engineering** in Information Technology
- **2+ years** of teaching experience in Computer Science
- Specializes in **Data Science** and **Python** development
- Passionate about **educational technology**

## 🎨 Design Features

- Gradient backgrounds with floating geometric shapes
- Typewriter effect for dynamic text
- Scroll-triggered animations
- Card hover effects with elevation
- Animated progress bars for skills
- Custom gradient scrollbar
- Smooth page transitions
- Form validation and feedback

## ⚡ Performance

- Optimized animations for 60fps
- Lazy loading for images and heavy components
- GPU-accelerated transforms
- Mobile performance considerations
- Accessibility-first approach

## 🌟 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📧 Email Service Setup

The contact form supports multiple email services. Choose one and configure:

### Option 1: Resend (Recommended for Vercel)
```bash
npm install resend
```
Set environment variables:
```
RESEND_API_KEY=re_your_api_key_here
```

### Option 2: EmailJS (Client-side, Free)
```bash
npm install @emailjs/browser
```
Set environment variables:
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### Option 3: SendGrid
```bash
npm install @sendgrid/mail
```
Set environment variables:
```
SENDGRID_API_KEY=SG.your_api_key_here
```

## 🚀 Deployment on Vercel

1. **Fork/Clone this repository**

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**
   In your Vercel dashboard, add these environment variables:
   ```
   # Choose your email service and add corresponding variables
   RESEND_API_KEY=your_api_key
   CONTACT_EMAIL=riya.mishra@email.com
   ```

4. **Deploy**
   - Vercel will automatically build and deploy
   - Your site will be available at `https://your-app-name.vercel.app`

5. **Custom Domain (Optional)**
   - Add your custom domain in Vercel dashboard
   - Configure DNS settings as instructed

## 📁 Project Structure

```
src/
├── app/
│   ├── api/contact/         # Contact form API endpoint
│   ├── globals.css          # Global styles and animations
│   ├── layout.tsx           # Root layout
│   └── page.tsx            # Main page
├── components/
│   ├── animations/         # Reusable animation components
│   ├── sections/          # Page sections (Hero, About, etc.)
│   ├── layout/            # Layout components (Navigation)
│   └── portfolio/         # Main portfolio component
├── hooks/
│   └── useInView.ts       # Intersection Observer hook
└── lib/
    ├── animations.ts      # Animation configurations
    └── email.ts          # Email service utilities
```

## 📝 API Endpoints

### POST `/api/contact`
Contact form submission endpoint.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "subject": "Collaboration Inquiry",
  "message": "Hello Riya, I'd like to discuss..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your message! Riya will get back to you soon."
}
```

## 🔧 Configuration

### Email Templates
Customize email templates in `src/lib/email.ts`:
- HTML and text versions
- Branded styling
- Dynamic content

### Form Validation
Form validation rules in `src/components/sections/ContactSection.tsx`:
- Required fields
- Email format validation
- Message length requirements
- Real-time error feedback

## 🎯 Future Enhancements

- Database integration for contact submissions
- Email notification system
- Admin dashboard for managing contacts
- Newsletter subscription
- Blog section for educational content
- Analytics integration
- Performance monitoring

## 📞 Contact

**Riya Mishra**
- 📍 Kathmandu, Nepal
- 📧 riya.mishra@email.com
- 💼 Available for collaborations and mentoring
- 🔗 [LinkedIn](https://linkedin.com/in/riya-mishra)
- 🐱 [GitHub](https://github.com/riya-mishra)

## 🛠️ Development Notes

### Local Development
- The contact form will log submissions to console
- In production, ensure email service is properly configured
- Test form submission before deploying

### Vercel Deployment
- Automatic builds on git push
- Serverless functions for API routes
- Environment variables in dashboard
- CDN and edge caching included

---

Built with ❤️ using modern web technologies and best practices for performance, accessibility, and user experience.
