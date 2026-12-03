import { ArrowRight, Plus } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import Link from "next/link";
import { Card, CardContent} from "@/components/ui/card";
import { launchData } from "@/mock/data";
import { launchTabs } from "@/constants/launch";

export default function Home() {
  return (
    <main className="container mx-auto">
      <section className="w-full max-w-480 px-4 py-8 sm:px-6 sm:py-12 lg:px-12 xl:px-24 xl:py-16">
        <Card className="bg-banner-gradient relative w-full overflow-hidden rounded-xl border-0 shadow-lg sm:rounded-2xl">
          {/* Responsive Decorative Rings */}
          <div
            aria-hidden="true"
            className="decorative-ring -top-20 -right-12 h-48 w-48 sm:-top-28 sm:right-36 sm:h-72 sm:w-72"
          />
          <div
            aria-hidden="true"
            className="decorative-ring -bottom-24 -right-16 h-56 w-56 sm:-bottom-32 sm:right-24 sm:h-80 sm:w-80"
          />

          <CardContent className="relative z-10 grid grid-cols-1 gap-6 p-5 sm:gap-8 sm:p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
            {/* 1. Heading & Description (Top on Mobile, Top-Left on Desktop) */}
            <div className="order-1 max-w-xl space-y-3 sm:space-y-4 md:col-start-1 md:row-start-1">
              <p className="text-banner-muted/80 text-[11px] font-semibold uppercase tracking-wider sm:text-xs sm:tracking-widest">
                Monday, May 18 &bull; Community Launches
              </p>

              <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Small ideas.
                <br />
                Big beginnings.
              </h1>

              <p className="text-banner-muted/90 max-w-md text-sm leading-relaxed sm:text-base">
                Discover what independent makers are building today. Find your
                next favorite tool, or share something you made.
              </p>
            </div>

            {/* 2. Stats Card (Middle on Mobile, Right Column Spanning Both Rows on Desktop) */}
            <div className="glass-panel order-2 w-full shrink-0 p-4 sm:p-6 md:col-start-2 md:row-span-2 md:row-start-1 md:w-64">
              <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-1">
                <div>
                  <div className="text-xl font-bold tracking-tight sm:text-2xl">
                    24
                  </div>
                  <div className="text-banner-muted/80 text-[11px] leading-snug sm:text-xs">
                    products launched today
                  </div>
                </div>

                <div className="border-banner-foreground/15 border-l pl-4 md:border-l-0 md:pl-0">
                  <div className="text-xl font-bold tracking-tight sm:text-2xl">
                    1,280
                  </div>
                  <div className="text-banner-muted/80 text-[11px] leading-snug sm:text-xs">
                    makers online this week
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Button (Bottom on Mobile, Bottom-Left on Desktop) */}
            <div className="order-3 md:col-start-1 md:row-start-2">
              <Button
                render={<Link href="/signup" />}
                nativeButton={false}
                variant="outline"
                size="sm"
                className="h-10 w-full justify-center sm:w-auto"
              >
                <Plus className="mr-2 h-4 w-4" />
                Launch your product
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="w-full max-w-480 px-4 py-8 sm:px-6 sm:py-12 lg:px-12 xl:px-24 xl:py-16 space-y-14">
        <div className="flex justify-between align-middle">
          <div className="">
            <h3 className="text-lg font-bold">Today’s launches</h3>
            <p className="font-light font-weight-light text-sm">
              Fresh ideas from the community
            </p>
          </div>
          <Link
            href="/leader-board"
            className={buttonVariants({
              variant: "link",
              className: "hover:no-underline! text-sky-400",
            })}
          >
            view leaderboard
            <ArrowRight className="ml-1 " />
          </Link>
        </div>
        <div className="">
          <Tabs defaultValue="overview">
             <TabsList className="bg-transparent space-x-4">
              {launchTabs.map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "cursor-pointer rounded-full text-sm px-4 focus:text-sky-400 focus:bg-sky-100 shadow-none",
                  })}
                >
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value="overview">
              <div>Overview content goes here.</div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </main>
  );
}
