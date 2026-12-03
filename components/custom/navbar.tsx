"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Bell, Menu, Palette, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "@/components/themes/theme-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { dropdownItems, links } from "@/constants/navbar";

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <nav className="flex h-20 items-center justify-between gap-2 px-3 sm:h-24 sm:px-4 md:px-6">
      <span className="shrink-0 text-lg font-bold md:text-xl">
        <Link href="/">LaunchLoop</Link>
      </span>
      <NavigationMenu className="hidden lg:flex">
        <NavigationMenuList>
          <NavigationMenuItem>
            {false && links.map((link) => (
              <NavigationMenuLink
                key={link.href}
                className={`${navigationMenuTriggerStyle()} text-sm font-semibold xl:text-base`}
                render={<Link href={link.href} />}
              >
                {link.title}
              </NavigationMenuLink>
            ))}
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <div className="min-w-0">
        {false && (
          <span className="flex mb-2 py-0.5 px-2">
            <Field>
              <Input id="search" type="text" placeholder="search launch..." />
            </Field>
          </span>
        )}
        <span className="flex items-center gap-2 md:gap-3 lg:gap-5">
          <Button
            variant="ghost"
            className="cursor-pointer"
            onClick={() => setTheme(isDark ? "light" : "dark")}
          >
            <Palette />
          </Button>
          {false ? (
            <Link
              href="/notifications"
              className={`${buttonVariants({ variant: "outline" })} "self-center relative"`}
            >
              <Badge
                className="absolute -right-2.5 -top-2.5 h-5 min-w-5 px-1 text-[10px] font-bold md:-right-3 md:-top-3"
                variant="destructive"
              >
                2
              </Badge>
              <Bell className="h-5 w-5 sm:h-6 sm:w-6" />
            </Link>
          ) : (
            <Link
              href="/signin"
              className={buttonVariants({
                variant: "outline",
                className: "h-10 px-4",
                size: "sm",
              })}
            >
              Sign in
            </Link>
          )}
          {false && (
          <DropdownMenu>
            <DropdownMenuTrigger
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-background outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-[calc(100vw-1.5rem)] max-w-72 lg:hidden"
            >
              {links.map((link) => (
                <DropdownMenuItem
                  key={link.href}
                  className="cursor-pointer py-2.5 text-sm font-semibold"
                  render={<Link href={link.href} />}
                >
                  {link.title}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer py-2.5 text-sm font-semibold sm:hidden"
                render={<Link href="/signup" />}
              >
                <Plus className="mr-2 h-4 w-4" />
                Submit launch
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          )}
          {false && (
            <DropdownMenu>
              <DropdownMenuTrigger className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                <Avatar className="h-10 w-10 cursor-pointer transition hover:opacity-90">
                  <AvatarImage src="" alt="User" />
                  <AvatarFallback className="bg-muted text-sm font-semibold text-muted-foreground">
                    {" "}
                    AG
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {dropdownItems.map((item) => (
                  <DropdownMenuItem
                    key={item.href}
                    className="cursor-pointer capitalize"
                    render={<Link href={item.href} />}
                  >
                    {item.title}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </span>
      </div>
    </nav>
  );
}