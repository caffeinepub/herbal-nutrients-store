import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useGetAllProducts, useSubmitInquiry } from "@/hooks/useQueries";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  CheckCircle2,
  Leaf,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const queryClient = new QueryClient();

const PRODUCT_IMAGES: Record<string, string> = {
  isabgol: "/assets/generated/product-isabgol.dim_400x300.jpg",
  mulethi: "/assets/generated/product-mulethi.dim_400x300.jpg",
  ashwagandha: "/assets/generated/product-ashwagandha.dim_400x300.jpg",
};

function getProductImage(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("isabgol") || lower.includes("isb"))
    return PRODUCT_IMAGES.isabgol;
  if (lower.includes("mulethi") || lower.includes("mul"))
    return PRODUCT_IMAGES.mulethi;
  if (lower.includes("ashwa") || lower.includes("asb"))
    return PRODUCT_IMAGES.ashwagandha;
  return PRODUCT_IMAGES.isabgol;
}

// Static fallback products shown until backend loads
const FALLBACK_PRODUCTS = [
  {
    id: BigInt(1),
    name: "Isabgol (Psyllium Husk)",
    description:
      "Premium quality isabgol husks sourced from the finest farms. A powerful natural fiber for digestive health.",
    benefits: [
      "Improves digestion",
      "Relieves constipation",
      "Lowers cholesterol",
      "Controls blood sugar",
    ],
    price: 120,
    unit: "200g",
    category: "Digestive Health",
    inStock: true,
  },
  {
    id: BigInt(2),
    name: "Mulethi (Licorice Root)",
    description:
      "Hand-selected mulethi roots, dried and processed to preserve maximum potency and natural sweetness.",
    benefits: [
      "Soothes sore throat",
      "Anti-inflammatory",
      "Boosts immunity",
      "Improves digestion",
    ],
    price: 95,
    unit: "100g",
    category: "Immunity Booster",
    inStock: true,
  },
  {
    id: BigInt(3),
    name: "Ashwagandha (Winter Cherry)",
    description:
      "Authentic ashwagandha root powder from certified organic farms in Rajasthan, India.",
    benefits: [
      "Reduces stress & anxiety",
      "Boosts energy",
      "Enhances stamina",
      "Improves sleep quality",
    ],
    price: 180,
    unit: "150g",
    category: "Adaptogen",
    inStock: true,
  },
  {
    id: BigInt(4),
    name: "Giloy (Guduchi)",
    description:
      "Pure giloy stem powder, known as the 'root of immortality' in Ayurveda for its immune-boosting properties.",
    benefits: [
      "Strengthens immunity",
      "Detoxifies body",
      "Anti-fever properties",
      "Manages diabetes",
    ],
    price: 150,
    unit: "100g",
    category: "Immunity Booster",
    inStock: true,
  },
  {
    id: BigInt(5),
    name: "Safed Tulsi (White Basil)",
    description:
      "Rare white variety of holy basil, prized for its superior medicinal properties and subtle fragrance.",
    benefits: [
      "Respiratory support",
      "Stress relief",
      "Anti-bacterial",
      "Promotes mental clarity",
    ],
    price: 110,
    unit: "50g",
    category: "Respiratory Health",
    inStock: true,
  },
  {
    id: BigInt(6),
    name: "Giloy + Tulsi Blend",
    description:
      "A powerful synergistic blend of giloy and tulsi for comprehensive immune support and overall wellness.",
    benefits: [
      "Complete immunity shield",
      "Antioxidant rich",
      "Fights infections",
      "Promotes vitality",
    ],
    price: 200,
    unit: "150g",
    category: "Blended Formula",
    inStock: false,
  },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#home", label: "Home", ocid: "nav.home.link" },
    { href: "#products", label: "Products", ocid: "nav.products.link" },
    { href: "#about", label: "About", ocid: "nav.about.link" },
    { href: "#contact", label: "Contact", ocid: "nav.contact.link" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-xs">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/assets/generated/herbal-logo-transparent.dim_200x200.png"
            alt="Nature's Pure Herbs"
            className="h-10 w-10 object-contain"
          />
          <span className="font-display font-bold text-xl text-primary">
            Nature's Pure Herbs
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid={link.ocid}
              className="text-foreground/70 hover:text-primary font-medium transition-colors text-sm"
            >
              {link.label}
            </a>
          ))}
          <Button size="sm" asChild>
            <a href="#products">Shop Now</a>
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-foreground/70 hover:text-primary"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-card border-t border-border"
          >
            <nav className="container py-4 flex flex-col gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={link.ocid}
                  onClick={() => setOpen(false)}
                  className="text-foreground/70 hover:text-primary font-medium py-1 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="relative h-[520px] md:h-[600px]">
        <img
          src="/assets/generated/herbal-hero.dim_1200x500.jpg"
          alt="Herbal nutrients collection"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />

        {/* Content */}
        <div className="relative z-10 container h-full flex flex-col justify-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="text-accent" size={18} />
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                100% Natural & Pure
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 hero-text-shadow leading-tight">
              Pure Herbal Nutrients,{" "}
              <span className="italic">Straight from Nature</span>
            </h1>
            <p className="text-white/85 text-lg mb-8 leading-relaxed">
              Discover the ancient wisdom of Ayurvedic herbs — carefully
              sourced, traditionally processed, and delivered to your doorstep.
              From Isabgol to Ashwagandha, experience nature's finest remedies.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                data-ocid="hero.primary_button"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg"
                asChild
              >
                <a href="#products">
                  <ShoppingBag className="mr-2" size={18} />
                  Shop Now
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/60 text-white hover:bg-white/10 backdrop-blur-sm"
                asChild
              >
                <a href="#about">Learn More</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust badges */}
      <div className="bg-primary py-3">
        <div className="container flex flex-wrap items-center justify-center gap-6 text-primary-foreground/90 text-sm">
          {[
            "✦ 100% Natural Ingredients",
            "✦ Ayurvedic Certified",
            "✦ No Preservatives",
            "✦ Free Shipping over ₹499",
          ].map((item) => (
            <span key={item} className="font-medium">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  index,
}: { product: (typeof FALLBACK_PRODUCTS)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      data-ocid={`products.item.${index + 1}`}
    >
      <Card className="h-full overflow-hidden shadow-herb hover:shadow-lg transition-shadow duration-300 border-border/60">
        {/* Product image */}
        <div className="relative h-44 overflow-hidden bg-muted">
          <img
            src={getProductImage(product.name)}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute top-3 left-3">
            <Badge
              variant={product.inStock ? "default" : "secondary"}
              className={
                product.inStock ? "bg-primary text-primary-foreground" : ""
              }
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </Badge>
          </div>
          <div className="absolute top-3 right-3">
            <Badge variant="outline" className="bg-card/90 text-xs">
              {product.category}
            </Badge>
          </div>
        </div>

        <CardHeader className="pb-2">
          <CardTitle className="font-display text-lg leading-tight">
            {product.name}
          </CardTitle>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {product.description}
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Benefits */}
          <ul className="space-y-1">
            {product.benefits.slice(0, 3).map((benefit) => (
              <li key={benefit} className="flex items-start gap-2 text-sm">
                <CheckCircle2
                  size={14}
                  className="text-primary mt-0.5 shrink-0"
                />
                <span className="text-foreground/80">{benefit}</span>
              </li>
            ))}
          </ul>

          {/* Price & CTA */}
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div>
              <span className="font-display font-bold text-2xl text-primary">
                ₹{product.price}
              </span>
              <span className="text-muted-foreground text-sm ml-1">
                / {product.unit}
              </span>
            </div>
            <Button
              size="sm"
              disabled={!product.inStock}
              className="font-medium"
              asChild={product.inStock}
            >
              {product.inStock ? (
                <a href="#contact">Inquire</a>
              ) : (
                <span>Unavailable</span>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function ProductsSection() {
  const { data: products, isLoading } = useGetAllProducts();
  const displayProducts =
    products && products.length > 0 ? products : FALLBACK_PRODUCTS;

  return (
    <section
      id="products"
      data-ocid="products.section"
      className="py-20 bg-background"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-px w-12 bg-primary/40" />
            <Leaf className="text-primary" size={18} />
            <div className="h-px w-12 bg-primary/40" />
          </div>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            Our Herbal Products
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Handpicked from nature's finest sources — each product is tested for
            purity, potency, and traditional quality standards.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-44 w-full rounded-lg" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProducts.map((product, index) => (
              <ProductCard
                key={String(product.id)}
                product={product}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function AboutSection() {
  const features = [
    {
      icon: "🌿",
      title: "100% Natural",
      desc: "No additives, preservatives, or artificial flavors. Pure as nature intended.",
    },
    {
      icon: "🏺",
      title: "Traditional Process",
      desc: "Time-tested Ayurvedic methods to preserve the full potency of every herb.",
    },
    {
      icon: "🔬",
      title: "Quality Tested",
      desc: "Every batch undergoes rigorous quality checks before reaching your hands.",
    },
    {
      icon: "🌱",
      title: "Ethically Sourced",
      desc: "Partnered with trusted farms that follow sustainable harvesting practices.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-secondary/40">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3">
              <img
                src="/assets/generated/product-ashwagandha.dim_400x300.jpg"
                alt="Ashwagandha"
                className="rounded-2xl object-cover w-full h-52 shadow-herb"
              />
              <img
                src="/assets/generated/product-mulethi.dim_400x300.jpg"
                alt="Mulethi"
                className="rounded-2xl object-cover w-full h-52 mt-8 shadow-herb"
              />
              <img
                src="/assets/generated/product-isabgol.dim_400x300.jpg"
                alt="Isabgol"
                className="rounded-2xl object-cover w-full h-40 -mt-4 col-span-2 shadow-herb"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded-2xl p-4 shadow-lg">
              <div className="flex items-center gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={12}
                    fill="currentColor"
                    className="text-accent"
                  />
                ))}
              </div>
              <p className="font-bold text-lg leading-none">500+</p>
              <p className="text-xs text-primary-foreground/80">
                Happy Customers
              </p>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-px w-8 bg-primary/40" />
                <Leaf className="text-primary" size={16} />
                <span className="text-primary font-medium text-sm uppercase tracking-wider">
                  Our Story
                </span>
              </div>
              <h2 className="font-display text-4xl font-bold text-foreground mb-4 leading-tight">
                Rooted in Tradition,
                <br />
                <span className="italic">Driven by Nature</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nature's Pure Herbs was born from a deep respect for India's
                rich Ayurvedic heritage. For generations, our ancestors relied
                on the wisdom of plants — and we're here to bring that knowledge
                back to your daily life.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We source directly from certified farmers who understand the
                importance of timing, soil quality, and ethical harvesting.
                Every herb in our range is processed with care to deliver
                maximum benefit, minimum processing.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-card rounded-xl p-4 border border-border shadow-xs"
                >
                  <span className="text-2xl mb-2 block">{f.icon}</span>
                  <h3 className="font-display font-semibold text-sm mb-1">
                    {f.title}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({
    storeName: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { mutate, isPending } = useSubmitInquiry();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => {
        setSubmitted(true);
        toast.success(
          "Your inquiry has been sent! We'll get back to you soon.",
        );
      },
      onError: () => {
        toast.error("Something went wrong. Please try again.");
      },
    });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-px w-12 bg-primary/40" />
            <Leaf className="text-primary" size={18} />
            <div className="h-px w-12 bg-primary/40" />
          </div>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Interested in bulk orders or have questions about our products? Send
            us a message and we'll respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10 max-w-4xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-6"
          >
            <div>
              <h3 className="font-display font-semibold text-xl mb-4">
                Contact Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone size={14} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Phone</p>
                    <p className="text-muted-foreground text-sm">
                      +91 98765 43210
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail size={14} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Email</p>
                    <p className="text-muted-foreground text-sm">
                      info@naturespureherbs.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={14} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Location</p>
                    <p className="text-muted-foreground text-sm">India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
              <p className="font-display font-semibold text-sm mb-1">
                Bulk Orders Welcome
              </p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                We offer special pricing for bulk orders and wholesalers.
                Contact us to discuss your requirements.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-3"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  data-ocid="contact.success_state"
                  className="text-center py-12 px-6 bg-primary/5 rounded-2xl border border-primary/20"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={32} className="text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Thank you for reaching out. Our team will get back to you
                    within 24 hours.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        storeName: "",
                        phone: "",
                        email: "",
                        message: "",
                      });
                    }}
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-4 bg-card p-6 rounded-2xl border border-border shadow-herb"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="storeName">Your Name / Business</Label>
                      <Input
                        id="storeName"
                        data-ocid="contact.storeName.input"
                        placeholder="Ramesh Medical Store"
                        value={form.storeName}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, storeName: e.target.value }))
                        }
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        data-ocid="contact.phone.input"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      data-ocid="contact.email.input"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      data-ocid="contact.message.textarea"
                      placeholder="Tell us about the products you're interested in, quantities, or any questions..."
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full font-semibold"
                    data-ocid="contact.submit_button"
                    disabled={isPending}
                  >
                    {isPending ? (
                      <>
                        <Loader2 size={16} className="mr-2 animate-spin" />{" "}
                        Sending...
                      </>
                    ) : (
                      "Send Inquiry"
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container py-10">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Leaf size={20} className="text-accent" />
              <span className="font-display font-bold text-lg">
                Nature's Pure Herbs
              </span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Bringing the ancient wisdom of Ayurvedic herbs to your doorstep.
              Pure, natural, and traditionally crafted.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>
                <a href="#home" className="hover:text-accent transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-accent transition-colors"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-accent transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-accent transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-semibold mb-3">Our Herbs</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>Isabgol (Psyllium Husk)</li>
              <li>Mulethi (Licorice Root)</li>
              <li>Ashwagandha</li>
              <li>Giloy (Guduchi)</li>
              <li>Safed Tulsi</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-primary-foreground/50">
          <p>© {year} Nature's Pure Herbs. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={utmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProductsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
