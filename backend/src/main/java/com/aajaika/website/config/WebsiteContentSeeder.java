package com.aajaika.website.config;

import com.aajaika.website.entity.*;
import com.aajaika.website.repository.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
public class WebsiteContentSeeder implements CommandLineRunner {

    private final FeatureModuleRepository featureRepo;
    private final PricingPlanRepository planRepo;
    private final FaqEntryRepository faqRepo;
    private final DemoChapterRepository demoRepo;
    private final SitePageContentRepository pageRepo;
    private final ObjectMapper objectMapper;

    public WebsiteContentSeeder(
            FeatureModuleRepository featureRepo,
            PricingPlanRepository planRepo,
            FaqEntryRepository faqRepo,
            DemoChapterRepository demoRepo,
            SitePageContentRepository pageRepo,
            ObjectMapper objectMapper
    ) {
        this.featureRepo = featureRepo;
        this.planRepo = planRepo;
        this.faqRepo = faqRepo;
        this.demoRepo = demoRepo;
        this.pageRepo = pageRepo;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(String... args) throws Exception {
        seedFeatures();
        seedPlans();
        seedFaqs();
        seedDemoChapters();
        seedPages();
    }

    private void seedFeatures() throws Exception {
        if (featureRepo.count() > 0) return;

        saveFeature("table-management", "Tables & QR Ordering • Scan & Order Instantly", "Operations & Billing", "Building2",
                "Customers scan the tabletop QR code to browse your live digital menu with photos, variants, and real-time availability—and place orders directly to the kitchen without waiting for captains.",
                List.of("Visual floor grid showing Available, Occupied, and Billed tables",
                        "Contactless QR self-ordering synced straight to the active table",
                        "Seamless coordination between dining floor staff and billing desk"),
                "Tables", "/images/features/table-management.png?v=4", 1);

        saveFeature("kot-management", "Smart KOT • Zero-Delay Kitchen Dispatch", "Operations & Billing", "Printer",
                "Confirmed dine-in, takeaway, and QR orders route instantaneously to kitchen display screens (KDS) and 80mm thermal printers with itemised prep notes and priority tracking.",
                List.of("Instant KOT generation with special cooking instructions and modifiers",
                        "Live kitchen status tracking from Pending to Preparing and Served",
                        "Automatic thermal KOT printing at kitchen and bar counters"),
                "KOT", "/images/features/kot-management.png?v=4", 2);

        saveFeature("menu-management", "Menu Management • Real-Time Availability", "Inventory & Sales", "TrendingUp",
                "Keep your restaurant catalogue organised by categories, pricing, and GST slabs. Toggle sold-out dishes off in one click so digital QR menus and POS counters stay 100% accurate.",
                List.of("Instant In-Stock / Out-of-Stock toggle across QR menus and POS",
                        "Structured food & beverage categories with GST rate mapping",
                        "Fast item search and variant selection during peak service hours"),
                "Menu Items", "/images/features/menu-management.png?v=4", 3);

        saveFeature("billing-invoices", "Billing & GST • Automated Calculations", "Operations & Billing", "Receipt",
                "Convert served KOTs into clean, itemised GST invoices in a single click—complete with automatic tax splits, custom discounts, and 80mm thermal or A4/A5 printing.",
                List.of("One-click table, takeaway, and counter POS invoice generation",
                        "Automatic CGST / SGST breakdown and flexible discount controls",
                        "Complete invoice history with Paid and Unpaid bill tracking"),
                "Billing / Invoices", "/images/features/billing-invoices.png?v=4", 4);

        saveFeature("payments-reconciliation", "Payments & UPI QR • Table-Side Checkout", "Inventory & Sales", "ShieldCheck",
                "Accept Cash, Card, UPI QR, and split payments effortlessly. Dynamic UPI QR codes appear right on the printed receipt or counter screen for instant, error-free settlement.",
                List.of("Dynamic UPI QR code generation for exact payable bill amounts",
                        "Mode-wise daily collection tracking across Cash, UPI, and Card",
                        "Unpaid bill request alerts so no table settlement is missed"),
                "Payments", "/images/features/payments-upi.png?v=4", 5);

        saveFeature("hotel-overview", "Hotel Overview & Live Dashboard", "Reporting & Control", "BarChart3",
                "Monitor your entire operational day from one unified command center—tracking Today’s Sales, active orders, table occupancy, pending bill requests, and exportable GST reports.",
                List.of("Live Today’s Sales, Today’s Orders, and payment mode breakdown",
                        "Real-time Available vs. Occupied table count and bill queue",
                        "Centralised branch reports and staff performance visibility"),
                "Hotel Overview", "/images/features/hotel-overview.png?v=4", 6);

        saveFeature("purchase-inventory", "Purchase & Stock Control", "Inventory & Sales", "Package",
                "Track vendor purchases, raw material stock levels, and daily kitchen procurement expenses.",
                List.of("Vendor purchase entry and procurement history",
                        "Stock level monitoring and inventory adjustments",
                        "Track ingredient and supply costs alongside sales"),
                "Purchase", "/images/features/purchase-stock.png?v=4", 7);

        saveFeature("staff-rooms-reports", "Staff, Guests & GST Reports", "Reporting & Control", "Users",
                "Manage staff accounts, guest directory, daily operations, and exportable GST & sales reports.",
                List.of("Staff management with role-based access and multi-branch support",
                        "Guest directory, corporate accounts, and visit history",
                        "Detailed sales reports and GST tax summary exports"),
                "Staff & Reports", "/images/features/staff-rooms-reports.png?v=4", 8);
    }

    private void saveFeature(String slug, String title, String category, String icon, String desc,
                             List<String> highlights, String tag, String image, int order) throws Exception {
        FeatureModule f = new FeatureModule();
        f.setSlug(slug);
        f.setTitle(title);
        f.setCategory(category);
        f.setIcon(icon);
        f.setShortDesc(desc);
        f.setHighlightsJson(objectMapper.writeValueAsString(highlights));
        f.setPreviewTag(tag);
        f.setImageUrl(image);
        f.setStageOrder(order);
        f.setActive(true);
        featureRepo.save(f);
    }

    private void seedPlans() throws Exception {
        if (planRepo.count() > 0) return;

        savePlan("trial", "7-Day Free Trial", "₹0", "₹0", "/7 days", "/7 days",
                "Try all Hotel POS, Tables, KOT & GST Billing features free for 7 days.",
                false, "Start 7-Day Free Trial",
                List.of("Full Hotel POS & Billing Access", "Tables, KOT & QR Ordering",
                        "GST Billing & Thermal Print", "7 Days Validity • Zero Risk"),
                "7 Days Free Trial", "Full POS & Billing evaluation", "No payment required", 1);

        savePlan("single_hotel", "Single Hotel", "₹999", "₹9,999", "/month", "/year",
                "Complete Hotel POS, KOT & GST Billing for a single hotel/location.",
                false, "Select Single Hotel",
                List.of("Single Hotel / Location (Max 1)", "Tables, KOT & QR Ordering",
                        "Universal GST Billing & Thermal Print", "Reports & Live Dashboard",
                        "₹999 Monthly / ₹9,999 Yearly"),
                "1 Hotel / Location", "Up to 15 Users · 25 Staff", "GST 18% applicable", 2);

        savePlan("branch_plan", "Branch Plan", "₹2,999", "₹29,999", "/month", "/year",
                "Manage up to 5 hotel branches with centralized Owner Dashboard & reports.",
                true, "Select Branch Plan",
                List.of("Up to 5 Hotel Branches", "Centralized Owner Admin Panel",
                        "Branch-wise KOT, Billing & Reports", "Priority Cloud Sync & Support",
                        "₹2,999 Monthly / ₹29,999 Yearly"),
                "Up to 5 Hotel Branches", "Up to 50 Users · 100 Staff", "GST 18% applicable", 3);

        savePlan("unlimited_branch", "Unlimited Branch Plan", "₹4,999", "₹49,999", "/month", "/year",
                "Unlimited hotel branches, multi-property analytics, and dedicated support.",
                false, "Select Unlimited Plan",
                List.of("Unlimited Hotel Branches", "Unlimited Users & Staff",
                        "Enterprise Multi-Branch Analytics", "Dedicated Priority Support",
                        "₹4,999 Monthly / ₹49,999 Yearly"),
                "Unlimited Hotel Branches", "Unlimited Users & Staff", "GST 18% applicable", 4);
    }

    private void savePlan(String code, String name, String mPrice, String yPrice, String mPeriod, String yPeriod,
                          String tagline, boolean recommended, String cta, List<String> highlights,
                          String scope, String limits, String tax, int order) throws Exception {
        PricingPlan p = new PricingPlan();
        p.setPlanCode(code);
        p.setName(name);
        p.setMonthlyPrice(mPrice);
        p.setYearlyPrice(yPrice);
        p.setMonthlyPeriod(mPeriod);
        p.setYearlyPeriod(yPeriod);
        p.setTagline(tagline);
        p.setRecommended(recommended);
        p.setCtaLabel(cta);
        p.setHighlightsJson(objectMapper.writeValueAsString(highlights));
        p.setScope(scope);
        p.setLimitsText(limits);
        p.setTaxText(tax);
        p.setDisplayOrder(order);
        p.setActive(true);
        planRepo.save(p);
    }

    private void seedFaqs() {
        if (faqRepo.count() > 0) return;

        saveFaq("General", "What is Aajaika and which businesses is it designed for?",
                "Aajaika is a hotel and restaurant management software suite built for hotels, dining halls, cafés, and multi-branch hospitality groups.", 1);
        saveFaq("Access & Setup", "What is the difference between the Desktop and Web application?",
                "Aajaika Desktop runs natively on Windows billing counters with thermal printer support, while Aajaika Web lets owners and managers access dashboards from any modern browser.", 2);
        saveFaq("Access & Setup", "Which Windows versions are supported?",
                "Aajaika Desktop supports Windows 10 (64-bit) and Windows 11 with standard 80mm thermal and A4/A5 printers.", 3);
        saveFaq("Billing & Plans", "What plans and free trial options are available?",
                "You can start with a 7-Day Free Trial (₹0) or subscribe to Single Hotel (₹999/mo), Branch Plan (₹2,999/mo), or Unlimited Branch Plan (₹4,999/mo).", 4);
        saveFaq("Hardware", "Which printers are supported for KOT and GST invoices?",
                "Standard 80mm ESC/POS thermal receipt printers and A4/A5 office printers are supported for KOTs and GST invoices.", 5);
        saveFaq("Support & Security", "How do I request a live demo or onboarding help?",
                "Use the Contact page to schedule a live demo or call +91 86258 19177 (Monday–Saturday, 10:00 AM – 7:00 PM).", 6);
    }

    private void saveFaq(String category, String question, String answer, int order) {
        FaqEntry f = new FaqEntry();
        f.setCategory(category);
        f.setQuestion(question);
        f.setAnswer(answer);
        f.setDisplayOrder(order);
        f.setActive(true);
        faqRepo.save(f);
    }

    private void seedDemoChapters() throws Exception {
        if (demoRepo.count() >= 5) return;

        if (demoRepo.count() == 0) {
            saveChapter("dashboard", "1. Hotel Overview", "01:15",
                    "Get an immediate overview of Today's Sales, Today's Orders, Available vs. Occupied Tables, and Bill Requests.",
                    "Aajaika Hotel Overview — Today at a Glance", "/images/workspace/workspace-overview.jpg",
                    List.of(Map.of("label", "Today's Orders", "value", "24"),
                            Map.of("label", "Available Tables", "value", "5 / 21"),
                            Map.of("label", "Occupied Tables", "value", "16 / 21")),
                    List.of(Map.of("id", "TBL-02", "detail", "Table 02 · Bill Request", "status", "Unpaid", "amount", "₹189"),
                            Map.of("id", "TBL-22", "detail", "Table 22 · Bill Request", "status", "Unpaid", "amount", "₹189")),
                    1);

            saveChapter("billing", "2. KOT & Billing / Invoices", "01:40",
                    "Send KOTs to the kitchen, calculate GST automatically, generate UPI QR, and print thermal invoices.",
                    "Billing / Invoices — Invoice #INV-2051", "/images/workspace/workspace-kot-billing.jpg",
                    List.of(Map.of("label", "Subtotal", "value", "₹1,820"),
                            Map.of("label", "Tax (GST)", "value", "₹91"),
                            Map.of("label", "Payable", "value", "₹1,911")),
                    List.of(Map.of("id", "KOT-01", "detail", "Paneer Tikka Platter × 2", "status", "Kitchen Sent", "amount", "₹760"),
                            Map.of("id", "KOT-02", "detail", "Garlic Naan × 4", "status", "Served", "amount", "₹280")),
                    2);
        }

        if (demoRepo.findBySlug("inventory").isEmpty()) {
            saveChapter("inventory", "3. Purchase & Menu Items", "01:25",
                    "Manage menu items, vendor purchases, and raw material stock levels from one place.",
                    "Purchase & Menu — Stock & Catalogue", "/images/features/purchase-stock.png",
                    List.of(Map.of("label", "Menu Items", "value", "148"),
                            Map.of("label", "In Stock", "value", "142"),
                            Map.of("label", "Low Stock", "value", "6")),
                    List.of(Map.of("id", "SKU-104", "detail", "Basmati Rice (25 kg)", "status", "Healthy", "amount", "18 bags"),
                            Map.of("id", "SKU-219", "detail", "Paneer Fresh Block", "status", "Low Stock", "amount", "4 kg"),
                            Map.of("id", "SKU-308", "detail", "Cooking Oil (15 L)", "status", "Healthy", "amount", "12 tins")),
                    3);
        }

        if (demoRepo.findBySlug("customers").isEmpty()) {
            saveChapter("customers", "4. Tables & Guest Directory", "01:05",
                    "Coordinate dining floor tables, QR orders, and guest directory records smoothly.",
                    "Tables & Guest Directory — Active Floor", "/images/workspace/workspace-tables-rooms.jpg",
                    List.of(Map.of("label", "Total Tables", "value", "21"),
                            Map.of("label", "Occupied", "value", "16"),
                            Map.of("label", "Orders Today", "value", "124")),
                    List.of(Map.of("id", "TBL-09", "detail", "Aarav Mehta · Table 09", "status", "Occupied", "amount", "₹1,450"),
                            Map.of("id", "TBL-12", "detail", "Meridian Travels · Corporate", "status", "Corporate", "amount", "₹3,200"),
                            Map.of("id", "TBL-15", "detail", "Priya Kulkarni · Regular", "status", "Dine-In", "amount", "₹860")),
                    4);
        }

        if (demoRepo.findBySlug("reports").isEmpty()) {
            saveChapter("reports", "5. Payments & GST Reports", "01:20",
                    "Reconcile Cash, UPI, and Card collections and export GST reports for accounting.",
                    "Payments & Reports — Daily Summary", "/images/workspace/workspace-payments-reports.jpg",
                    List.of(Map.of("label", "Cash", "value", "₹18,400"),
                            Map.of("label", "UPI / Card", "value", "₹42,150"),
                            Map.of("label", "Thermal Printer", "value", "Ready")),
                    List.of(Map.of("id", "RPT-DAY", "detail", "Daily Sales Summary", "status", "Generated", "amount", "₹60,550"),
                            Map.of("id", "RPT-GST", "detail", "GST Tax Breakdown", "status", "Ready", "amount", "₹3,027"),
                            Map.of("id", "PRT-080", "detail", "80mm Thermal Receipt Test", "status", "Online", "amount", "COM3")),
                    5);
        }
    }

    private void saveChapter(String slug, String title, String duration, String summary, String screenTitle,
                             String screenshot, List<Map<String, String>> metrics, List<Map<String, String>> rows,
                             int order) throws Exception {
        DemoChapter d = new DemoChapter();
        d.setSlug(slug);
        d.setTitle(title);
        d.setDuration(duration);
        d.setSummary(summary);
        d.setScreenTitle(screenTitle);
        d.setScreenshotUrl(screenshot);
        d.setMetricsJson(objectMapper.writeValueAsString(metrics));
        d.setRowsJson(objectMapper.writeValueAsString(rows));
        d.setDisplayOrder(order);
        d.setActive(true);
        demoRepo.save(d);
    }

    private void seedPages() throws Exception {
        savePageIfAbsent("home", "One Platform. Complete Business Control.",
                "Manage your hotel and restaurant operations with Aajaika.",
                Map.of(
                        "eyebrow", "Hotel & Restaurant Management Software",
                        "heroTitle", "One Platform. Complete Business Control.",
                        "heroSubtitle", "Manage KOT, GST billing, QR ordering, inventory, and daily reports from one smart platform.",
                        "highlights", List.of("28 Days Free Trial", "No Credit Card Required", "GST Ready", "Free Setup Support"),
                        "platforms", List.of("Aajaika Desktop (Windows)", "Aajaika Web App")
                ));

        savePageIfAbsent("features", "Built for practical hospitality workflows",
                "Every module in Aajaika is designed to keep billing counters fast, kitchen orders clear, and daily reports accurate.",
                Map.of(
                        "eyebrow", "Product Capabilities · 8 Core Modules",
                        "deploymentNote", "Specific module availability, tax fields, and user permission roles depend on your selected package and onboarding configuration."
                ));

        savePageIfAbsent("demo", "See how Aajaika works in daily operations",
                "Interactive Product Walkthrough across Hotel Overview, KOT & GST Billing, Tables & QR Ordering, and Reports.",
                Map.of(
                        "eyebrow", "Interactive Product Walkthrough",
                        "ctaHeading", "Ready to deploy Aajaika at your property?"
                ));

        savePageIfAbsent("pricing", "Select the right plan for your hotel network",
                "Start with a 7-Day Free Trial or choose Monthly or Annual billing below.",
                Map.of(
                        "eyebrow", "Aajaika Commercial Pricing",
                        "billingCycles", List.of("MONTHLY", "ANNUAL"),
                        "assurances", List.of("18% GST Compliant Billing", "Windows Desktop + Web", "Guided Onboarding")
                ));

        savePageIfAbsent("download", "Get Aajaika Desktop or launch the Web App",
                "Download Aajaika Desktop for Windows 10/11 or open the Aajaika Web App in your browser.",
                Map.of(
                        "eyebrow", "Download Center · Windows & Web",
                        "supportedOs", "Windows 10 / 11 (64-bit)",
                        "webAppLabel", "Open Aajaika Web App"
                ));

        savePageIfAbsent("about", "Empowering Restaurants with Smarter Technology.",
                "Aajaika is a modern restaurant management software solution designed to simplify daily business operations, improve efficiency, and help restaurant owners manage their businesses with confidence.",
                Map.of(
                        "eyebrow", "ABOUT AAJAIKA",
                        "whoWeAre", "Aajaika is built to simplify restaurant management through smart, reliable, and easy-to-use technology. We bring essential business operations together in one platform, helping restaurant owners manage billing, inventory, customers, expenses, and business reports efficiently.",
                        "mission", "Our mission is to make restaurant management simpler, smarter, and more accessible through technology. We aim to reduce manual work, improve operational efficiency, and empower restaurant owners with tools that make everyday business management easier.",
                        "vision", "Our vision is to become a trusted technology partner for restaurants and food businesses by delivering innovative, user-friendly, and scalable management solutions.",
                        "whyChoose", List.of("Smart GST Billing", "Inventory Management", "Business Analytics", "Multi-User Access", "Expense Tracking", "Easy Accessibility"),
                        "modules", List.of("GST Billing", "Inventory Management", "Customer Management", "Expense Tracking", "Barcode & QR Billing", "Business Reports", "Multi-User Access", "Automatic Backup"),
                        "coreValues", List.of("Simplicity", "Innovation", "Reliability", "Customer Focus", "Efficiency", "Growth"),
                        "whoWeServe", List.of("Restaurants", "Cafes", "Hotels with Food & Dining Operations", "Takeaway Businesses", "Mess & Food Service Businesses"),
                        "commitment", "We are committed to delivering practical, reliable, and user-friendly technology that helps restaurant owners manage their businesses with greater convenience and confidence."
                ));

        savePageIfAbsent("contact", "Connect with our team",
                "Schedule a live Aajaika demo, request hotel pricing, or get onboarding assistance.",
                Map.of(
                        "eyebrow", "HOTEL SOFTWARE SUITE • GET IN TOUCH",
                        "enquiryTypes", List.of("Live Demo", "Pricing & Plans", "Technical Onboarding", "General Enquiry")
                ));

        savePageIfAbsent("faq", "Frequently asked questions",
                "Find clear answers about Aajaika Desktop, the Web App, supported Windows versions, thermal printers, and onboarding.",
                Map.of(
                        "eyebrow", "Help & FAQ Center",
                        "categories", List.of("All", "General", "Access & Setup", "Billing & Plans", "Hardware", "Support & Security")
                ));

        savePageIfAbsent("contact-info", "Direct Concierge Desk",
                "Karvenagar, Pune office & enquiry channels",
                Map.of("phone", "+91 86258 19177",
                        "salesEmail", "sales@aajaika.com",
                        "infoEmail", "info@aajaika.com",
                        "address", "Karvenagar, Pune, MH 411052 • Near Koliwada Hotel",
                        "workingHours", "Monday – Saturday, 10:00 AM – 7:00 PM",
                        "responseExpectation", "Typically within 1 business day"));

        savePageIfAbsent("privacy", "Privacy Policy",
                "How Aajaika handles enquiry and contact data",
                Map.of("retention", "Enquiry records are retained only to respond to your request and provide onboarding.",
                        "contactEmail", "info@aajaika.com"));

        savePageIfAbsent("terms", "Terms of Service",
                "Website and service usage terms",
                Map.of("gst", "18% GST applies to paid subscriptions.",
                        "billingCycles", List.of("7-Day Free Trial", "Monthly", "Annual")));

        savePageIfAbsent("license", "Software License",
                "Aajaika Desktop & Web licensing scope",
                Map.of("platforms", List.of("Windows 10/11 (64-bit)", "Modern Web Browsers"),
                        "tiers", List.of("Single Hotel", "Branch Plan (up to 5)", "Unlimited Branch Plan")));

        savePageIfAbsent("settings", "Aajaika",
                "Complete Hotel & Restaurant Management Software",
                Map.of(
                        "brandName", "Aajaika",
                        "supportEmail", "support@aajaika.com",
                        "salesEmail", "sales@aajaika.com",
                        "whatsappNumber", "+91 86258 19177",
                        "maintenanceMode", false
                ));
    }

    private void savePageIfAbsent(String key, String title, String subtitle, Map<String, Object> payload) throws Exception {
        if (pageRepo.findByPageKeyIgnoreCase(key).isPresent()) return;
        SitePageContent p = new SitePageContent();
        p.setPageKey(key);
        p.setTitle(title);
        p.setSubtitle(subtitle);
        p.setPayloadJson(objectMapper.writeValueAsString(payload));
        pageRepo.save(p);
    }
}
