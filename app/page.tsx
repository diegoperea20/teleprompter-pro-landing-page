"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, EyeOff, Monitor, Keyboard, Settings, Play, RotateCcw, ChevronDown } from "lucide-react"
import { useState, useEffect } from "react"

export default function TeleprompterProLanding() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsVisible(true)

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-[#1c1c1c] overflow-hidden">
      {/* Animated background particles */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-[#ff58ee]/10 to-[#d3add0]/10 rounded-full blur-3xl animate-pulse"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transition: "all 0.3s ease-out",
          }}
        />
        <div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-[#ff58ee]/5 to-[#d3add0]/5 rounded-full blur-2xl animate-bounce"
          style={{ animationDuration: "3s" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-[#d3add0]/5 to-[#ff58ee]/5 rounded-full blur-2xl animate-bounce"
          style={{ animationDuration: "4s", animationDelay: "1s" }}
        />
      </div>

      {/* Header */}
      <header
        className={`bg-[#2f2f2f] text-[#e2e2e2] py-4 px-6 relative z-10 transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 group">
            <img
              src="/iconimage.png"
              alt="Teleprompter Pro Icon"
              className="w-10 h-10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
            />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#e2e2e2] to-[#d3add0] bg-clip-text text-transparent">
              Teleprompter Pro
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#features"
              className="hover:text-[#ff58ee] transition-all duration-300 hover:scale-105 relative group"
            >
              Features
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ff58ee] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a
              href="#download"
              className="hover:text-[#ff58ee] transition-all duration-300 hover:scale-105 relative group"
            >
              Download
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ff58ee] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a
              href="#support"
              className="hover:text-[#ff58ee] transition-all duration-300 hover:scale-105 relative group"
            >
              Support
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ff58ee] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="gradient-hero text-[#e2e2e2] py-20 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Badge
            className={`mb-6 bg-[#ff58ee] text-[#1c1c1c] transition-all duration-1000 delay-300 hover:scale-110 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <EyeOff className="w-4 h-4 mr-2 animate-pulse" />
            Invisible During Screen Share
          </Badge>
          <h2
            className={`text-5xl md:text-6xl font-bold mb-6 text-balance transition-all duration-1000 delay-500 bg-gradient-to-r from-[#e2e2e2] via-[#d3add0] to-[#e2e2e2] bg-clip-text text-transparent ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            Transform Your Presentations with{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-[#ff58ee] to-[#d3add0] bg-clip-text text-transparent animate-pulse">
                Teleprompter Pro
              </span>
              <div className="absolute -inset-1 bg-gradient-to-r from-[#ff58ee]/20 to-[#d3add0]/20 blur-lg animate-pulse"></div>
            </span>
          </h2>
          <p
            className={`text-xl md:text-2xl mb-8 text-[#9b9b9b] text-pretty transition-all duration-1000 delay-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            The only teleprompter that stays invisible during screen sharing. Perfect for content creators, presenters,
            and professionals.
          </p>
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <a
              href="/Teleprompter Pro Setup 1.0.0.exe"
              download
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-lg font-medium transition-all h-10 px-6 py-4 bg-[#ff58ee] hover:bg-[#ff58ee]/90 text-[#1c1c1c] transform hover:scale-105 duration-300 hover:shadow-2xl hover:shadow-[#ff58ee]/25 group"
            >
              <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
              Download Now
            </a>
            <a
              href="https://github.com/diegoperea20/teleprompter-pro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-lg font-medium transition-all h-10 px-6 py-4 border border-[#ff58ee] text-[#ff58ee] hover:bg-[#ff58ee] hover:text-[#1c1c1c] bg-transparent transform hover:scale-105 duration-300 hover:shadow-2xl hover:shadow-[#d3add0]/25 group"
            >
              <Play className="mr-2 h-5 w-5 group-hover:animate-spin" />
              Watch Demo
            </a>
          </div>
        </div>

        {/* Floating scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-[#ff58ee] animate-pulse" />
        </div>
      </section>

      {/* App Screenshots */}
      <section className="py-16 px-6 bg-[#2f2f2f] relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:rotate-1 bg-[#1c1c1c] border-[#9b9b9b]/20">
              <CardContent className="p-0">
                <div className="overflow-hidden">
                  <img
                    src="/teleprompterPro.png"
                    alt="Teleprompter Pro Main Interface"
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 bg-gradient-to-br from-[#1c1c1c] to-[#2f2f2f]">
                  <h3 className="font-semibold mb-2 text-transparent bg-gradient-to-r from-[#ff58ee] to-[#d3add0] bg-clip-text">
                    Clean Interface
                  </h3>
                  <p className="text-sm text-[#9b9b9b]">Simple, distraction-free writing environment</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:-rotate-1 delay-100 bg-[#1c1c1c] border-[#9b9b9b]/20">
              <CardContent className="p-0">
                <div className="overflow-hidden">
                  <img
                    src="/settings.png"
                    alt="Settings Panel"
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 bg-gradient-to-br from-[#1c1c1c] to-[#2f2f2f]">
                  <h3 className="font-semibold mb-2 text-transparent bg-gradient-to-r from-[#ff58ee] to-[#d3add0] bg-clip-text">
                    Customizable Settings
                  </h3>
                  <p className="text-sm text-[#9b9b9b]">Adjust colors, fonts, and display preferences</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:rotate-1 delay-200 bg-[#1c1c1c] border-[#9b9b9b]/20">
              <CardContent className="p-0">
                <div className="overflow-hidden">
                  <img
                    src="/Transparency.png"
                    alt="Transparency Feature"
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 bg-gradient-to-br from-[#1c1c1c] to-[#2f2f2f]">
                  <h3 className="font-semibold mb-2 text-transparent bg-gradient-to-r from-[#ff58ee] to-[#d3add0] bg-clip-text">
                    Transparency Control
                  </h3>
                  <p className="text-sm text-[#9b9b9b]">Adjust window opacity for perfect visibility</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 relative bg-[#1c1c1c]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#e2e2e2] via-[#ff58ee] to-[#d3add0] bg-clip-text text-transparent">
              Powerful Features for Professionals
            </h2>
            <p className="text-xl text-[#9b9b9b] max-w-2xl mx-auto">
              Everything you need for seamless presentations and content creation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: EyeOff,
                title: "Invisible Mode",
                desc: "Completely invisible during screen sharing in Zoom, Teams, Meet, and more",
                delay: "0ms",
              },
              {
                icon: Play,
                title: "Auto Scroll",
                desc: "Adjustable scrolling speed with play/pause controls for perfect timing",
                delay: "100ms",
              },
              {
                icon: Monitor,
                title: "Always On Top",
                desc: "Stay visible over all applications with customizable transparency",
                delay: "200ms",
              },
              {
                icon: Keyboard,
                title: "Keyboard Shortcuts",
                desc: "Control everything with hotkeys: Ctrl+Space, Ctrl+I, F11, and more",
                delay: "300ms",
              },
              {
                icon: Settings,
                title: "Customizable",
                desc: "Adjust text size, colors, alignment, and display preferences",
                delay: "400ms",
              },
              {
                icon: RotateCcw,
                title: "Cross Platform",
                desc: "Available for Windows, macOS, and Linux with native performance",
                delay: "500ms",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="text-center p-6 group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:bg-gradient-to-br hover:from-[#2f2f2f] hover:to-[#1c1c1c] border-2 hover:border-[#ff58ee]/50 bg-[#2f2f2f] border-[#9b9b9b]/20"
                style={{ animationDelay: feature.delay }}
              >
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#ff58ee]/20 to-[#d3add0]/20 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-all duration-300 group-hover:rotate-12 group-hover:shadow-lg">
                    <feature.icon className="h-8 w-8 text-[#ff58ee] group-hover:animate-pulse" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#e2e2e2] group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#ff58ee] group-hover:to-[#d3add0] group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-[#9b9b9b] group-hover:text-[#e2e2e2] transition-colors duration-300">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="bg-[#2f2f2f] text-[#e2e2e2] py-20 px-6 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute top-10 left-10 w-32 h-32 bg-[#ff58ee] rounded-full animate-ping"
            style={{ animationDuration: "3s" }}
          ></div>
          <div
            className="absolute bottom-10 right-10 w-24 h-24 bg-[#d3add0] rounded-full animate-ping"
            style={{ animationDuration: "4s", animationDelay: "1s" }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-[#e2e2e2] via-[#d3add0] to-[#e2e2e2] bg-clip-text text-transparent">
            Download Teleprompter Pro
          </h2>
          <p className="text-xl mb-12 text-[#9b9b9b] animate-pulse">
            Available for Windows, macOS, and Linux. Choose your platform below.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { platform: "Windows", desc: "Windows 10/11 compatible", file: ".exe", delay: "0ms" },
              { platform: "macOS", desc: "macOS 10.15+ compatible", file: ".dmg", delay: "200ms" },
              { platform: "Linux", desc: "Ubuntu, Debian, Fedora", file: ".AppImage", delay: "400ms" },
            ].map((platform, index) => (
              <Card
                key={index}
                className="bg-[#1c1c1c] text-[#e2e2e2] group hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 hover:rotate-2 hover:bg-gradient-to-br hover:from-[#2f2f2f] hover:to-[#1c1c1c] border-[#9b9b9b]/20"
                style={{ animationDelay: platform.delay }}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#ff58ee]/20 to-[#d3add0]/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-125 transition-all duration-300 group-hover:rotate-12 group-hover:shadow-xl">
                    <Monitor className="h-8 w-8 text-[#ff58ee] group-hover:animate-bounce" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-[#e2e2e2] group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#ff58ee] group-hover:to-[#d3add0] group-hover:bg-clip-text transition-all duration-300">
                    {platform.platform}
                  </h3>
                  <p className="text-[#9b9b9b] mb-6">{platform.desc}</p>
                  <a
                    href={platform.platform === 'Windows' ? "/Teleprompter Pro Setup 1.0.0.exe" : "https://github.com/diegoperea20/teleprompter-pro"}
                    {...(platform.platform === 'Windows' ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                    className={`w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all h-10 px-4 py-2 ${
                      platform.platform === 'Windows' 
                        ? 'bg-[#ff58ee] hover:bg-[#ff58ee]/90 text-[#1c1c1c]' 
                        : 'bg-[#333] hover:bg-[#444] text-white border border-[#555]'
                    } group-hover:scale-105 duration-300 hover:shadow-xl hover:shadow-[#ff58ee]/25`}
                  >
                    <Download className="h-4 w-4 group-hover:animate-bounce" />
                    {platform.platform === 'Windows' ? 'Download .exe' : 'View on GitHub'}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 p-6 bg-[#1c1c1c]/50 rounded-lg backdrop-blur-sm border border-[#ff58ee]/20 hover:bg-[#1c1c1c]/70 transition-all duration-300">
            <h3 className="text-lg font-semibold mb-2 text-transparent bg-gradient-to-r from-[#d3add0] to-[#ff58ee] bg-clip-text">
              System Requirements
            </h3>
            <p className="text-sm text-[#9b9b9b]">
              • Windows 10/11, macOS 10.15+, or Linux (64-bit) • 4GB RAM minimum • 100MB free disk space
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials/Use Cases */}
      <section className="py-20 px-6 bg-[#1c1c1c] relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#e2e2e2] via-[#ff58ee] to-[#d3add0] bg-clip-text text-transparent">
              Perfect for Every Professional
            </h2>
            <p className="text-xl text-[#9b9b9b]">
              Trusted by content creators, educators, and business professionals worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                emoji: "🎥",
                title: "Content Creators",
                desc: "Record professional videos without visible teleprompters. Perfect for YouTube, courses, and social media.",
                delay: "0ms",
              },
              {
                emoji: "👨‍🏫",
                title: "Educators",
                desc: "Deliver smooth online lectures and presentations while maintaining eye contact with your audience.",
                delay: "200ms",
              },
              {
                emoji: "💼",
                title: "Business Professionals",
                desc: "Ace your presentations, webinars, and client calls with confidence and professionalism.",
                delay: "400ms",
              },
            ].map((useCase, index) => (
              <Card
                key={index}
                className="p-6 group hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 hover:bg-gradient-to-br hover:from-[#2f2f2f] hover:to-[#1c1c1c] border-2 hover:border-[#ff58ee]/50 bg-[#2f2f2f] border-[#9b9b9b]/20"
                style={{ animationDelay: useCase.delay }}
              >
                <CardContent className="space-y-4">
                  <div className="text-6xl group-hover:scale-125 transition-all duration-300 group-hover:animate-bounce">
                    {useCase.emoji}
                  </div>
                  <h3 className="text-xl font-semibold text-[#e2e2e2] group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#ff58ee] group-hover:to-[#d3add0] group-hover:bg-clip-text transition-all duration-300">
                    {useCase.title}
                  </h3>
                  <p className="text-[#9b9b9b] group-hover:text-[#e2e2e2] transition-colors duration-300">
                    {useCase.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="support" className="bg-[#2f2f2f] text-[#e2e2e2] py-12 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="group">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/iconimage.png"
                  alt="Teleprompter Pro Icon"
                  className="w-8 h-8 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                />
                <h3 className="text-lg font-semibold bg-gradient-to-r from-[#ff58ee] to-[#d3add0] bg-clip-text text-transparent">
                  Teleprompter Pro
                </h3>
              </div>
              <p className="text-sm text-[#9b9b9b]">
                Professional teleprompter software for content creators and presenters.
              </p>
            </div>

            {[
              { 
                title: "Product", 
                links: [
                  { text: "Features", href: "#features" },
                  { text: "Download", href: "#download" }
                 
                ] 
              },
              { 
                title: "Support", 
                links: [
                  { text: "Documentation", href: "https://github.com/diegoperea20/teleprompter-pro" }
                
                ] 
              },
              { 
                title: "Developer", 
                links: [
                  { text: "GitHub", href: "https://github.com/diegoperea20/teleprompter-pro" },
                  { text: "License", href: "https://github.com/diegoperea20/teleprompter-pro" }
                ] 
              },
            ].map((section, index) => (
              <div key={index}>
                <h4 className="font-semibold mb-4 text-transparent bg-gradient-to-r from-[#ff58ee] to-[#d3add0] bg-clip-text">
                  {section.title}
                </h4>
                <ul className="space-y-2 text-sm">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : '_self'}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                        className="hover:text-[#ff58ee] transition-all duration-300 hover:translate-x-1 inline-block relative group text-[#9b9b9b]"
                      >
                        {link.text}
                        <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#ff58ee] transition-all duration-300 group-hover:w-full"></span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-[#9b9b9b]/20 mt-8 pt-8 text-center">
            <p className="text-sm text-[#9b9b9b]">
              © 2025 Teleprompter Pro. Created by{" "}
              <a
                href="https://github.com/diegoperea20"
                className="text-[#ff58ee] hover:underline transition-all duration-300 hover:text-[#d3add0]"
              >
                Diego Ivan Perea Montealegre
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
