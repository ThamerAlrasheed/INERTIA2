import { Sidebar } from "@/components/layout/Sidebar";
import { AIChat } from "@/components/layout/AIChat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search, Book, MessageCircle, FileQuestion, Phone, Mail, ExternalLink } from "lucide-react";

export default function Help() {
  return (
    <div className="flex h-screen bg-[#0f1115] text-gray-100 font-sans overflow-hidden">
      <div className="scanline" />
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
        <div className="p-8 max-w-5xl mx-auto space-y-8">
          
          {/* Header Section */}
          <div className="text-center py-8 space-y-4">
            <h1 className="text-4xl font-display font-bold text-white">How can we help you?</h1>
            <p className="text-gray-400 max-w-2xl mx-auto">Browse our documentation, check FAQs, or contact our support team for assistance with the INERTIA BCP Platform.</p>
            <div className="relative max-w-md mx-auto mt-6">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
              <Input placeholder="Search for help articles..." className="bg-[#16181d] border-white/10 pl-10 h-12 text-lg" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Documentation */}
            <Card className="bg-[#16181d] border-white/10 hover:bg-white/5 transition-colors cursor-pointer group">
              <CardHeader>
                <div className="h-12 w-12 rounded bg-blue-500/10 flex items-center justify-center text-blue-500 mb-2 group-hover:scale-110 transition-transform">
                  <Book className="h-6 w-6" />
                </div>
                <CardTitle>Documentation</CardTitle>
                <CardDescription>Comprehensive guides on creating plans, running drills, and BIA.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="p-0 text-blue-400 group-hover:text-blue-300">Read Guides <ExternalLink className="h-3 w-3 ml-1" /></Button>
              </CardContent>
            </Card>

            {/* FAQs */}
            <Card className="bg-[#16181d] border-white/10 hover:bg-white/5 transition-colors cursor-pointer group">
              <CardHeader>
                <div className="h-12 w-12 rounded bg-purple-500/10 flex items-center justify-center text-purple-500 mb-2 group-hover:scale-110 transition-transform">
                  <FileQuestion className="h-6 w-6" />
                </div>
                <CardTitle>FAQs</CardTitle>
                <CardDescription>Answers to common questions about platform usage and troubleshooting.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="p-0 text-purple-400 group-hover:text-purple-300">View FAQs <ExternalLink className="h-3 w-3 ml-1" /></Button>
              </CardContent>
            </Card>

            {/* Support */}
            <Card className="bg-[#16181d] border-white/10 hover:bg-white/5 transition-colors cursor-pointer group">
              <CardHeader>
                <div className="h-12 w-12 rounded bg-green-500/10 flex items-center justify-center text-green-500 mb-2 group-hover:scale-110 transition-transform">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <CardTitle>Live Support</CardTitle>
                <CardDescription>Chat with our BCP experts or open a support ticket.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="p-0 text-green-400 group-hover:text-green-300">Contact Us <ExternalLink className="h-3 w-3 ml-1" /></Button>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Accordion */}
          <Card className="bg-[#16181d] border-white/10">
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-white/10">
                  <AccordionTrigger className="hover:text-primary">How do I activate a BCP plan during an emergency?</AccordionTrigger>
                  <AccordionContent className="text-gray-400">
                    Navigate to your Dashboard, select the specific plan, and click the red "Activate Plan" button in the top right corner. This will trigger the notification system to the recovery team.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-white/10">
                  <AccordionTrigger className="hover:text-primary">Can I export my plan to PDF?</AccordionTrigger>
                  <AccordionContent className="text-gray-400">
                    Yes, go to the "Plan Overview" tab and click the "Export PDF" button in the header actions. You can choose between a summary report or a full detailed audit report.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-white/10">
                  <AccordionTrigger className="hover:text-primary">How often should I run a simulation drill?</AccordionTrigger>
                  <AccordionContent className="text-gray-400">
                    Industry best practices recommend running a tabletop exercise quarterly and a full functional drill at least once a year. The AI assistant can schedule these for you based on your criticality level.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="border-white/10">
                  <AccordionTrigger className="hover:text-primary">Who can approve my BCP updates?</AccordionTrigger>
                  <AccordionContent className="text-gray-400">
                    Approval workflows are routed to the designated Plan Owner and then to the Central BCM Committee. You can track approval status in the Dashboard.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Contact Footer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
             <div className="bg-primary/10 border border-primary/20 p-6 rounded-lg flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-black">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Emergency Hotline</h3>
                  <p className="text-gray-400 text-sm">24/7 Immediate Assistance</p>
                  <p className="text-primary font-mono text-lg mt-1">+965 112 (Ext 9999)</p>
                </div>
             </div>
             <div className="bg-white/5 border border-white/10 p-6 rounded-lg flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Email Support</h3>
                  <p className="text-gray-400 text-sm">Response within 24 hours</p>
                  <p className="text-white font-mono text-lg mt-1">support@inertia-bcm.com</p>
                </div>
             </div>
          </div>

        </div>
      </main>
      <AIChat />
    </div>
  );
}
