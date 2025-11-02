
"use client"

import { SetStateAction, JSX, SVGProps, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import MyCalendar from "../MyCalender"
import "react-big-calendar/lib/css/react-big-calendar.css"

export default function UserDashboard() {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true)
  const [selectedSection, setSelectedSection] = useState("My Calendar")
  const [selectedTimezone, setSelectedTimezone] = useState("UTC")
  const [userProfile, setUserProfile] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "555-1234",
  })
  const handleNavToggle = () => {
    setIsNavCollapsed(!isNavCollapsed)
  }
  const handleSectionChange = (section: SetStateAction<string>) => {
    setSelectedSection(section)
  }
  const handleTimezoneChange = (timezone: SetStateAction<string>) => {
    setSelectedTimezone(timezone)
  }
  const handleProfileUpdate = (updatedProfile: SetStateAction<{ name: string; email: string; phone: string }>) => {
    setUserProfile(updatedProfile)
  }
  return (
    <div className="flex min-h-screen w-full">
      <nav
        className={` left-0 top-0 z-10 h-full w-64 bg-background border-r border-muted transition-all duration-300 ${
          isNavCollapsed ? "-ml-64" : "ml-0"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-6">
          <div className="text-lg font-bold">
            Billing
          </div>
          <Button variant="ghost" size="icon" onClick={handleNavToggle} className="rounded-full">
            <ChevronLeftIcon className="h-5 w-5" />
            <span className="sr-only">Toggle navigation</span>
          </Button>
        </div>
        <div className="mt-6 space-y-4 px-4">
          <Link
            href="#"
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
              selectedSection === "My Calendar" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
            }`}
            onClick={() => handleSectionChange("My Calendar")}
            prefetch={false}
          >
            <CalendarIcon className="h-5 w-5" />
            My Calendar
          </Link>
          <Accordion type="single" collapsible className="space-y-1">
            <AccordionItem value="item-1">
              <AccordionTrigger className="flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
                <div className="flex items-center gap-2">
                  <WalletIcon className="h-5 w-5" />
                  Financials
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-1 pl-6">
                <Link
                  href="#"
                  className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                    selectedSection === "Approve" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                  }`}
                  onClick={() => handleSectionChange("Approve")}
                  prefetch={false}
                >
                  Approve Jobs for Invoicing
                </Link>
                <Link
                  href="#"
                  className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                    selectedSection === "Current" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                  }`}
                  onClick={() => handleSectionChange("Current")}
                  prefetch={false}
                >
                  View Current Invoice
                </Link>
                <Link
                  href="#"
                  className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                    selectedSection === "Invoice" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                  }`}
                  onClick={() => handleSectionChange("Invoice")}
                  prefetch={false}
                >
                  View Invoice
                </Link>
                <Link
                  href="#"
                  className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                    selectedSection === "Payment" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                  }`}
                  onClick={() => handleSectionChange("Payment")}
                  prefetch={false}
                >
                  View Payments
                </Link>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Link
            href="#"
            className="flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            onClick={() => handleSectionChange("Logout")}
            prefetch={false}
          >
            <LogOutIcon className="h-5 w-5" />
            Logout
          </Link>
        </div>
      </nav>
      <div className="flex-1 bg-muted/40 p-6 sm:p-8 md:p-10">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={handleNavToggle} className="rounded-full rotate-180">
              <ChevronLeftIcon className="h-5 w-5" />
              <span className="sr-only">Toggle navigation</span>
            </Button>
            <h1 className="text-2xl ">Welocme Julie</h1>
          </div>
          <div className="flex items-center gap-4">
            <Select value={selectedTimezone} onValueChange={handleTimezoneChange} className="w-auto">
              <SelectTrigger>
                <SelectValue placeholder="Timezone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="UTC">UTC</SelectItem>
                <SelectItem value="PST">PST</SelectItem>
                <SelectItem value="EST">EST</SelectItem>
                <SelectItem value="CET">CET</SelectItem>
              </SelectContent>
            </Select>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="rounded-full">
                <Avatar className="h-8 w-8">
                  {/* <AvatarImage src="/placeholder-user.jpg" /> */}
                  <AvatarFallback>{userProfile.name.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="font-medium">{userProfile.name}</div>
                  <div className="text-sm text-muted-foreground">{userProfile.email}</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <div className="flex items-center gap-2">
                    <UserIcon className="h-4 w-4" />
                    <span>Profile</span>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="sm" className="ml-auto">
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Edit Profile</DialogTitle>
                        <DialogDescription>Update your personal information.</DialogDescription>
                      </DialogHeader>
                      <div>
                        <div className="grid gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                              id="name"
                              defaultValue={userProfile.name}
                              onChange={(e) => handleProfileUpdate({ ...userProfile, name: e.target.value })}
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              type="email"
                              defaultValue={userProfile.email}
                              onChange={(e) => handleProfileUpdate({ ...userProfile, email: e.target.value })}
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="phone">Phone</Label>
                            <Input
                              id="phone"
                              defaultValue={userProfile.phone}
                              onChange={(e) => handleProfileUpdate({ ...userProfile, phone: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <div>
                          <Button variant="outline">Cancel</Button>
                        </div>
                        <Button>Save</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <div className="flex items-center gap-2">
                    <LogOutIcon className="h-4 w-4" />
                    <span>Logout</span>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="flex-1 p-0 ">
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
            <div className=" flex rounded-lg bg-background p-2 shadow">
              <MyCalendar />
            </div>
            <div className="rounded-lg bg-background p-6 shadow">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <h2 className="text-lg font-bold">Legends</h2>
                  <div className="grid gap-2">
                    <div className="text-sm ">
                      
                    </div>
                    <div className="text-sm md:text-md text-white px-2 py-1 bg-[#63b2f6] rounded-md ">
                      Assignment
                    </div>
                    <div className="text-sm md:text-md text-white px-2 py-1 rounded-md bg-[#c94e48]">
                      Client Out of Office
                    </div>
                    <div className="text-sm md:text-md text-white px-2 py-1 rounded-md bg-[#febb64]">
                      Organization Holiday
                    </div>
                    <div className="text-sm md:text-md text-white px-2 py-1 rounded-md bg-[#a37438]">
                      Not Available for Job
                    </div>
                    <div className="text-sm md:text-md text-white px-2 py-1 rounded-md bg-gray-500">
                      Cancelled
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="grid gap-2">
                  <h2 className="text-lg font-bold">Upcoming Events</h2>
                  <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Meeting with Client</div>
                        <div className="text-sm text-muted-foreground">Tomorrow, 10:00 AM - 11:00 AM</div>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Quarterly Review</div>
                        <div className="text-sm text-muted-foreground">Friday, 2:00 PM - 4:00 PM</div>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

function CalendarIcon(props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  )
}


function ChevronDownIcon(props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}


function ChevronLeftIcon(props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}


function LogOutIcon(props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" x2="9" y1="12" y2="12" />
    </svg>
  )
}


function UserIcon(props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}


function WalletIcon(props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </svg>
  )
}


function XIcon(props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}