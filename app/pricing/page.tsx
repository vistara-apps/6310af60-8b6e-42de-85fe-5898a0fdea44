import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Sparkles, Zap, Crown } from "lucide-react"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out ContentSpark",
    features: [
      "3 content generations per month",
      "3 content repurposing tasks per month",
      "Basic AI models",
      "Community support",
    ],
    limitations: [
      "Limited to 3 requests per month",
      "Basic content quality",
    ],
    cta: "Get Started",
    popular: false,
    icon: Sparkles,
  },
  {
    name: "Basic",
    price: "$15",
    period: "per month",
    description: "Great for individual creators",
    features: [
      "10 content generations per month",
      "10 content repurposing tasks per month",
      "Advanced AI models",
      "Priority support",
      "Content history & export",
      "Multiple content formats",
    ],
    cta: "Start Basic Plan",
    popular: true,
    icon: Zap,
    priceId: process.env.NEXT_PUBLIC_STRIPE_BASIC_PRICE_ID,
  },
  {
    name: "Pro",
    price: "$45",
    period: "per month",
    description: "Perfect for professional creators and teams",
    features: [
      "Unlimited content generations",
      "Unlimited content repurposing",
      "Premium AI models",
      "Priority support",
      "Content history & export",
      "Multiple content formats",
      "Advanced customization",
      "Team collaboration",
      "API access",
    ],
    cta: "Start Pro Plan",
    popular: false,
    icon: Crown,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID,
  },
]

export default function PricingPage() {
  return (
    <AppShell>
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Start for free and upgrade as you grow. All plans include our core features 
            with different usage limits and capabilities.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <Card 
                key={plan.name} 
                className={`relative ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <CardHeader className="text-center pb-6">
                  <div className="flex justify-center mb-4">
                    <div className={`p-3 rounded-lg ${
                      plan.name === 'Free' ? 'bg-gray-100' :
                      plan.name === 'Basic' ? 'bg-primary/10' : 'bg-accent/10'
                    }`}>
                      <Icon className={`h-8 w-8 ${
                        plan.name === 'Free' ? 'text-gray-600' :
                        plan.name === 'Basic' ? 'text-primary' : 'text-accent'
                      }`} />
                    </div>
                  </div>
                  
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-text-primary">{plan.price}</span>
                    <span className="text-text-secondary ml-2">/{plan.period}</span>
                  </div>
                  <CardDescription className="mt-2 text-base">
                    {plan.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Features */}
                  <div className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-text-primary">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Limitations for free plan */}
                  {plan.limitations && (
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-xs text-text-secondary mb-2">Limitations:</p>
                      <div className="space-y-2">
                        {plan.limitations.map((limitation, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="h-5 w-5 mt-0.5 flex-shrink-0 flex items-center justify-center">
                              <div className="h-1 w-1 bg-gray-400 rounded-full"></div>
                            </div>
                            <span className="text-xs text-text-secondary">{limitation}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* CTA Button */}
                  <div className="pt-4">
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? "default" : "outline"}
                      size="lg"
                    >
                      {plan.cta}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  Can I change plans anytime?
                </h3>
                <p className="text-text-secondary">
                  Yes! You can upgrade or downgrade your plan at any time. Changes will be 
                  reflected in your next billing cycle.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  What happens if I exceed my limits?
                </h3>
                <p className="text-text-secondary">
                  If you reach your monthly limit, you'll be prompted to upgrade your plan. 
                  Your account won't be suspended, but you won't be able to generate new content.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  Is there a free trial?
                </h3>
                <p className="text-text-secondary">
                  Our Free plan serves as a trial - you can use ContentSpark with 3 generations 
                  per month at no cost to see if it's right for you.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  How does billing work?
                </h3>
                <p className="text-text-secondary">
                  All paid plans are billed monthly. You can cancel anytime and you'll retain 
                  access until the end of your current billing period.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-surface rounded-lg-custom p-8">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            Ready to supercharge your content creation?
          </h2>
          <p className="text-text-secondary mb-6">
            Join thousands of creators who are already using ContentSpark to create better content faster.
          </p>
          <Button size="lg">
            Get Started for Free
          </Button>
        </div>
      </div>
    </AppShell>
  )
}
