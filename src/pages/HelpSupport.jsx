import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { HelpCircle, BookOpen, Video, MessageSquare, Mail, PlayCircle, ExternalLink } from 'lucide-react';

const HelpSupport = () => {
  const faqs = [
    { q: "How do I add a new Golden Vendor?", a: "Vendors are automatically flagged as Golden Vendors based on their revenue and order frequency. You can view the specific criteria in the Golden Vendors module." },
    { q: "Can I export reports to Excel?", a: "Yes, every data table and report module features an 'Export' button at the top right, allowing you to download data as a CSV/Excel file." },
    { q: "How do I reset my password?", a: "Go to System Settings > User Profile, click on Security, and select 'Change Password'. If you're locked out, contact your admin." },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">Help & Support</h1>
        <p className="text-[hsl(var(--muted-foreground))] mt-1">Access guides, tutorials, and contact our support team.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-blue-50/50 border-blue-100 hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">Knowledge Base</h3>
            <p className="text-sm text-slate-500 mt-2">Read our detailed documentation and guides.</p>
          </CardContent>
        </Card>

        <Card className="bg-emerald-50/50 border-emerald-100 hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Video className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">Video Tutorials</h3>
            <p className="text-sm text-slate-500 mt-2">Watch step-by-step video walkthroughs.</p>
          </CardContent>
        </Card>

        <Card className="bg-purple-50/50 border-purple-100 hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">Live Chat</h3>
            <p className="text-sm text-slate-500 mt-2">Chat directly with a support agent.</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-blue-600" />
              Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="p-4 rounded-lg bg-slate-50 border border-slate-100">
                <h4 className="font-medium text-slate-800 flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">Q.</span> {faq.q}
                </h4>
                <p className="text-sm text-slate-600 mt-2 flex items-start gap-2">
                  <span className="text-slate-400 mt-0.5">A.</span> {faq.a}
                </p>
              </div>
            ))}
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1 mt-4">
              View all FAQs <ExternalLink className="h-3 w-3" />
            </button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-slate-600" />
                Contact Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Issue Type</label>
                  <select className="input-field w-full">
                    <option>Technical Issue (Bug)</option>
                    <option>Billing & Subscription</option>
                    <option>Feature Request</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Description</label>
                  <textarea className="input-field w-full h-32" placeholder="Describe your issue in detail..." />
                </div>
                <button type="button" className="btn-primary w-full">Submit Ticket</button>
              </form>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 text-white border-0">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">SalesPro AI Version 2.4.1</h3>
                <p className="text-sm text-slate-400 mt-1">Last updated: Today</p>
              </div>
              <button className="text-sm font-medium text-blue-400 hover:text-blue-300 hover:underline">
                View Changelog
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HelpSupport;
