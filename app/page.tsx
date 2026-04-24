import { MobileHeader } from "@/components/mobile-header"
import { CountdownTimer } from "@/components/countdown-timer"
import { StatsCarousel } from "@/components/stats-carousel"
import { TrendingDepartments } from "@/components/trending-departments"
import { QuickActions } from "@/components/quick-actions"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function Home() {
  return (
    <main className="min-h-screen bg-background pb-24">
      {/* Mobile container with max width */}
      <div className="max-w-md mx-auto px-4">
        <MobileHeader />
        
        {/* Hero Countdown Section */}
        <section className="bg-card rounded-[2rem] p-4 mb-6 ring-1 ring-border/50">
          <CountdownTimer />
        </section>

        {/* Today's Stats Carousel */}
        <section className="mb-6">
          <StatsCarousel />
        </section>

        {/* Quick Actions Grid */}
        <section className="mb-6">
          <QuickActions />
        </section>

        {/* Trending Departments */}
        <section className="mb-6">
          <TrendingDepartments />
        </section>

        {/* Motivational Card */}
        <section className="mb-6">
          <div className="bg-gradient-to-br from-neon-blue/20 via-neon-purple/15 to-neon-pink/20 rounded-3xl p-5 ring-1 ring-neon-blue/30">
            <p className="text-foreground text-center font-medium text-pretty">
              {"\"Başarı, her gün tekrarlanan küçük çabaların toplamıdır.\""}
            </p>
            <p className="text-muted-foreground text-center text-sm mt-2">
              - Robert Collier
            </p>
          </div>
        </section>
      </div>

      <BottomNavigation />
    </main>
  )
}
