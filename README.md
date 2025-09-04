# ContentSpark

**Effortlessly generate and repurpose content for creators.**

ContentSpark is a web application that helps content creators generate initial drafts and repurpose long-form content into short-form clips efficiently using AI.

## Features

### 🚀 Core Features

- **AI Content Generator**: Generate high-quality content drafts from simple prompts
- **Content Repurposer**: Transform long-form content into short-form clips for different platforms
- **Subscription Management**: Flexible pricing tiers with Stripe integration
- **Usage Tracking**: Monitor your content generation and repurposing activities

### 🎨 Design System

- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Responsive Design**: Works seamlessly across desktop and mobile devices
- **Custom Design Tokens**: Consistent spacing, colors, and typography
- **Accessible**: WCAG compliant components

### 🔧 Technical Features

- **Next.js 14**: Latest React framework with App Router
- **TypeScript**: Full type safety throughout the application
- **Prisma**: Type-safe database ORM with SQLite
- **OpenAI Integration**: Powered by GPT-4 for content generation
- **Stripe Integration**: Secure subscription and payment processing

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API key
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd contentspark
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Fill in your environment variables:
   ```env
   # Database
   DATABASE_URL="file:./dev.db"
   
   # NextAuth.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   
   # OpenAI API
   OPENAI_API_KEY="your-openai-api-key-here"
   
   # Stripe
   STRIPE_SECRET_KEY="your-stripe-secret-key-here"
   STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key-here"
   STRIPE_WEBHOOK_SECRET="your-stripe-webhook-secret-here"
   
   # Stripe Price IDs
   STRIPE_BASIC_PRICE_ID="price_basic_plan_id"
   STRIPE_PRO_PRICE_ID="price_pro_plan_id"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── ai/           # AI content generation endpoints
│   │   └── stripe/       # Stripe payment endpoints
│   ├── dashboard/        # Dashboard pages
│   ├── pricing/          # Pricing page
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── app-shell.tsx     # Main app layout
│   ├── content-card.tsx  # Content display component
│   └── input-area.tsx    # Content input component
├── lib/                  # Utility functions
│   ├── db.ts            # Database client
│   ├── stripe.ts        # Stripe utilities
│   └── utils.ts         # General utilities
├── prisma/              # Database schema and migrations
└── public/              # Static assets
```

## API Endpoints

### Content Generation
- `POST /api/ai/generate` - Generate content from a prompt
- `POST /api/ai/repurpose` - Repurpose long-form content

### Stripe Integration
- `POST /api/stripe/create-checkout` - Create Stripe checkout session
- `POST /api/stripe/webhook` - Handle Stripe webhooks

## Database Schema

### User Model
- `id`: Unique identifier
- `email`: User email address
- `subscriptionPlan`: Current subscription (free, basic, pro)
- `stripeCustomerId`: Stripe customer ID
- `stripeSubscriptionId`: Stripe subscription ID
- `createdAt`: Account creation date

### ContentRequest Model
- `id`: Unique identifier
- `userId`: Reference to user
- `type`: Request type (generate, repurpose)
- `inputContent`: User's input prompt/content
- `generatedContent`: AI-generated output
- `status`: Processing status (pending, processing, completed, failed)
- `createdAt`: Request creation date

## Subscription Plans

### Free Plan
- 3 content generations per month
- 3 content repurposing tasks per month
- Basic AI models
- Community support

### Basic Plan ($15/month)
- 10 content generations per month
- 10 content repurposing tasks per month
- Advanced AI models
- Priority support
- Content history & export

### Pro Plan ($45/month)
- Unlimited content generations
- Unlimited content repurposing
- Premium AI models
- Priority support
- Advanced features
- Team collaboration
- API access

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema changes
- `npm run db:studio` - Open Prisma Studio

### Environment Setup

1. **OpenAI API Key**: Get your API key from [OpenAI Platform](https://platform.openai.com/)
2. **Stripe Setup**: 
   - Create products and prices in Stripe Dashboard
   - Set up webhook endpoints for subscription events
   - Configure webhook secret for security

### Database Management

The application uses Prisma with SQLite for development. For production, you can easily switch to PostgreSQL or MySQL by updating the `DATABASE_URL` and provider in `prisma/schema.prisma`.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Heroku
- AWS
- Google Cloud Platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please contact [support@contentspark.com](mailto:support@contentspark.com) or create an issue in the GitHub repository.

---

Built with ❤️ using Next.js, TypeScript, and OpenAI.
