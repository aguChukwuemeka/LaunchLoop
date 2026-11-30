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
import { Bell, Menu, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "@/components/themes/theme-provider";
import { Switch } from "@/components/ui/switch";
import { Button, buttonVariants } from "@/components/ui/button";
import { dropdownItems, links } from "@/constants/navbar";


export default function Navbar() {
  // resolvedTheme is what's actually shown, even when following the OS ("system").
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
            {links.map((link) => (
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
          {false ? (
            <Link href="/notifications" className={`${buttonVariants({ variant: "outline" })} "self-center relative"`}>
              <Badge
                className="absolute -right-2.5 -top-2.5 h-5 min-w-5 px-1 text-[10px] font-bold md:-right-3 md:-top-3"
                variant="destructive"
              >
                2
              </Badge>
              <Bell className="h-5 w-5 sm:h-6 sm:w-6" />
            </Link>
          ) : (
            <Link href="/signin" className="self-center">
              Sign in
            </Link>
          )}
          <Link
            href="/signup"
            className={buttonVariants({
              variant: "outline",
              className: "h-10",
              size: "sm",
            })}
          >
            {true && <Plus className="h-4 w-4" />} Submit launch
          </Link>
          {/* <Button
            render={<Link href="/signup" />}
            nativeButton={false}
            variant="outline"
            className: "h-10"
            size="sm"
          >
            <Plus className="h-4 w-4" /> Submit launch
          </Button> */}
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
          {true && (
            <DropdownMenu>
              <DropdownMenuTrigger className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                <Avatar className="h-10 w-10 cursor-pointer transition hover:opacity-90">
                  <AvatarImage src="" alt="User" />
                  <AvatarFallback className="bg-muted text-sm font-semibold text-muted-foreground">
                    AG
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {dropdownItems.map((item) =>
                  item.subItems ? (
                    <DropdownMenuSub key={item.href}>
                      <DropdownMenuSubTrigger className="cursor-pointer capitalize">
                        {item.title}
                      </DropdownMenuSubTrigger>
                      <DropdownMenuPortal>
                        <DropdownMenuSubContent>
                          {item.subItems.map((subItem) =>
                            subItem.isThemeToggle ? (
                              <DropdownMenuSub key={subItem.href}>
                                <DropdownMenuSubTrigger className="cursor-pointer capitalize">
                                  {subItem.title}
                                </DropdownMenuSubTrigger>
                                <DropdownMenuPortal>
                                  <DropdownMenuSubContent>
                                    <DropdownMenuItem
                                      className="flex items-center justify-between gap-4 cursor-pointer"
                                      closeOnClick={false} // Keeps menu open when toggling
                                      onClick={() =>
                                        setTheme(isDark ? "light" : "dark")
                                      }
                                    >
                                      <span>Dark Mode</span>
                                      {/* Display only: the whole row handles the click */}
                                      <Switch
                                        checked={isDark}
                                        tabIndex={-1}
                                        aria-hidden
                                        className="pointer-events-none"
                                      />
                                    </DropdownMenuItem>
                                  </DropdownMenuSubContent>
                                </DropdownMenuPortal>
                              </DropdownMenuSub>
                            ) : (
                              <DropdownMenuItem
                                key={subItem.href}
                                className="cursor-pointer capitalize"
                                render={<Link href={subItem.href} />}
                              >
                                {subItem.title}
                              </DropdownMenuItem>
                            ),
                          )}
                        </DropdownMenuSubContent>
                      </DropdownMenuPortal>
                    </DropdownMenuSub>
                  ) : (
                    <DropdownMenuItem
                      key={item.href}
                      className="cursor-pointer capitalize"
                      render={<Link href={item.href} />}
                    >
                      {item.title}
                    </DropdownMenuItem>
                  ),
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </span>
      </div>
    </nav>
  );
}
