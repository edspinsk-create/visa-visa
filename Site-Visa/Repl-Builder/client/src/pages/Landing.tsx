import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ContactForm } from "@/components/ContactForm";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  FileText,
  Truck,
  HelpCircle,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight,
  Menu,
  Phone,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Landing() {
  const { t } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const NavLinks = () => (
    <>
      <button onClick={() => scrollTo("services")} className="font-medium hover:text-primary transition-colors">{t('nav.services')}</button>
      <button onClick={() => scrollTo("process")} className="font-medium hover:text-primary transition-colors">{t('nav.process')}</button>
      <button onClick={() => scrollTo("faq")} className="font-medium hover:text-primary transition-colors">{t('nav.faq')}</button>
      <button onClick={() => scrollTo("contact")} className="font-medium hover:text-primary transition-colors">{t('nav.contacts')}</button>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary/20">
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 md:h-20 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Truck className="h-6 w-6 md:h-8 md:w-8 text-destructive" />
            <span className="text-xl md:text-2xl font-bold font-display tracking-tight text-primary">
              VisaDriver<span className="text-destructive">.by</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center">
            <NavLinks />
            <div className="w-px h-6 bg-border mx-2" />
            <LanguageSwitcher />
            <Button 
              variant="default" 
              onClick={() => scrollTo("contact")}
              className="bg-primary hover:bg-primary/90 font-semibold"
            >
              {t('hero.cta')}
            </Button>
          </nav>

          {/* Mobile Nav */}
          <div className="flex items-center gap-4 md:hidden">
            <LanguageSwitcher />
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col gap-6 mt-10 text-lg">
                  <NavLinks />
                  <Button 
                    variant="destructive" 
                    onClick={() => scrollTo("contact")}
                    className="w-full mt-4"
                  >
                    {t('hero.cta')}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        
        {/* Hero Section */}
        <section className="relative pt-20 pb-24 md:pt-32 md:pb-36 bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-white overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-destructive/20 rounded-full blur-3xl"></div>
          
          <div className="container px-4 relative z-10 text-center">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sm font-medium text-white/90 mb-4 animate-fade-in">
                <ShieldCheck className="w-4 h-4 text-destructive" />
                <span>Официальные консультации</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] font-display text-balance text-white">
                {t('hero.title')}
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
                {t('hero.subtitle')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button 
                  size="lg" 
                  onClick={() => scrollTo("contact")}
                  className="bg-destructive hover:bg-destructive/90 text-white font-bold h-14 px-8 text-lg rounded-full shadow-lg shadow-destructive/25 transition-transform hover:scale-105"
                >
                  {t('hero.cta')}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={() => scrollTo("process")}
                  className="bg-transparent border-white/20 text-white hover:bg-white/10 font-bold h-14 px-8 text-lg rounded-full"
                >
                  {t('nav.process')}
                </Button>
              </div>

              <p className="text-xs text-white/40 pt-4">{t('hero.disclaimer')}</p>
            </div>
          </div>
        </section>

        {/* Trust Block */}
        <Section background="white" className="-mt-16 md:-mt-20 pt-0 relative z-20">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: FileText, title: t('trust.item1'), desc: t('trust.desc1') },
              { icon: Truck, title: t('trust.item2'), desc: t('trust.desc2') },
              { icon: ShieldCheck, title: t('trust.item3'), desc: t('trust.desc3') },
            ].map((item, idx) => (
              <div key={idx} className="bg-card p-8 rounded-2xl shadow-xl shadow-black/5 border border-border/50 hover:border-primary/20 transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Audience */}
        <Section background="gray">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('audience.title')}</h2>
            <div className="h-1 w-20 bg-destructive mx-auto rounded-full" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 text-center max-w-2xl mx-auto">
            {[
              { icon: null, text: t('audience.item1'), color: 'primary', iconType: 'text' },
              { icon: FileText, text: t('audience.item2'), color: 'destructive', iconType: 'icon' },
              { icon: CheckCircle2, text: t('audience.item3'), color: 'white-border', iconType: 'icon' },
              { icon: ShieldCheck, text: t('audience.item4'), color: 'accent', iconType: 'icon' }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                {item.iconType === 'text' ? (
                  <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center mb-4 text-2xl font-bold shadow-lg shadow-primary/20">
                    C
                  </div>
                ) : item.color === 'white-border' ? (
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center mb-4 shadow-lg">
                    <item.icon className="w-8 h-8" />
                  </div>
                ) : item.color === 'accent' ? (
                  <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-600 flex items-center justify-center mb-4 shadow-lg">
                    <item.icon className="w-8 h-8" />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-full bg-destructive text-white flex items-center justify-center mb-4 shadow-lg shadow-destructive/20">
                    <item.icon className="w-8 h-8" />
                  </div>
                )}
                <h3 className="text-lg font-bold leading-tight">{item.text}</h3>
              </div>
            ))}
          </div>
        </Section>

        {/* Services */}
        <Section id="services" background="white">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('services.title')}</h2>
                <p className="text-xl text-muted-foreground">{t('services.desc')}</p>
              </div>
              
              <div className="grid gap-4">
                {[
                  t('services.s1'),
                  t('services.s3'),
                  t('services.s4')
                ].map((service, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-green-500/10 text-green-600 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-lg">{service}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl flex gap-3 text-orange-800 text-sm">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <p>{t('hero.disclaimer')}. {t('trust.desc1')}</p>
              </div>
            </div>

            <div className="relative">
              {/* Unsplash image of a truck/road */}
              {/* Driver checking documents near truck */}
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="/driver.jpg"
                  alt="Professional female truck driver" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-2/3 p-6 bg-primary text-white rounded-2xl shadow-xl z-20 hidden md:block">
                <p className="font-bold text-lg mb-1">Опыт 5+ лет</p>
                <p className="text-primary-foreground/80 text-sm">Мы помогли сотням водителей получить визы без лишних нервов.</p>
              </div>
            </div>
          </div>
        </Section>

        {/* Process */}
        <Section id="process" background="blue" className="text-white">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('process.title')}</h2>
            <div className="h-1 w-20 bg-destructive mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              { step: "01", title: t('process.step1'), icon: MessageCircle },
              { step: "02", title: t('process.step2'), icon: FileText },
              { step: "03", title: t('process.step3'), icon: Clock },
              { step: "04", title: t('process.step4'), icon: MapPin },
              { step: "05", title: t('process.step5'), icon: ShieldCheck },
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="bg-white/10 border border-white/10 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 h-full flex flex-col items-center text-center">
                  <span className="text-5xl font-black text-white/5 absolute top-2 right-4 group-hover:text-white/10 transition-colors">{item.step}</span>
                  <div className="w-12 h-12 bg-destructive rounded-full flex items-center justify-center mb-4 shadow-lg shadow-destructive/20">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg leading-tight">{item.title}</h3>
                </div>
                {i < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-white/20" />
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* FAQ */}
        <Section id="faq" background="white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">{t('faq.title')}</h2>
            <div className="space-y-4">
              <div className="p-6 bg-card rounded-xl border border-border/50 shadow-sm">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-primary" />
                  {t('faq.q1')}
                </h3>
                <p className="text-muted-foreground">{t('faq.a1')}</p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border/50 shadow-sm">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  {t('faq.q2')}
                </h3>
                <p className="text-muted-foreground">{t('faq.a2')}</p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border/50 shadow-sm">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  {t('faq.q3')}
                </h3>
                <p className="text-muted-foreground">{t('faq.a3')}</p>
              </div>
            </div>
          </div>
        </Section>

        {/* Contact Form Section */}
        <Section id="contact" background="gray">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="order-2 lg:order-1">
              <ContactForm />
            </div>
            <div className="order-1 lg:order-2 space-y-8 lg:pt-10">
              <h2 className="text-4xl font-bold text-primary font-display leading-tight">
                {t('contact.ready')}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('contact.subtitle')}
              </p>
              
              <div className="space-y-6 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{t('contact.callUs')}</h4>
                    <a href="tel:+375291777446" className="text-destructive font-semibold hover:underline">
                      +375 29 177 74 46
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{t('contact.messengers')}</h4>
                    <p className="text-muted-foreground">{t('contact.platforms')}</p>
                    <p className="text-sm text-muted-foreground mt-1">{t('contact.anytime')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

      </main>

      <footer className="bg-primary text-primary-foreground py-12 border-t border-primary-foreground/10">
        <div className="container px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Truck className="h-6 w-6 text-destructive" />
                <span className="text-xl font-bold font-display">VisaDriver.by</span>
              </div>
              <p className="text-white/60 max-w-sm">
                Профессиональная визовая поддержка для водителей-международников. Работаем официально, честно и прозрачно.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">{t('nav.services')}</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li>Рабочая виза D</li>
                <li>Запись в ВЦ</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">{t('nav.contacts')}</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li>
                  <a href="tel:+375291777446" className="hover:text-destructive transition-colors font-semibold text-white">
                    +375 29 177 74 46
                  </a>
                </li>
                <li>eds.pinsk@gmail.com</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
            <p>© 2024 VisaDriver.by. {t('footer.rights')}</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">{t('footer.privacy')}</a>
              <a href="#" className="hover:text-white transition-colors">{t('footer.legal')}</a>
            </div>
          </div>
          <p className="text-xs text-center text-white/20 mt-8">
            {t('footer.disclaimer')}
          </p>
        </div>
      </footer>
    </div>
  );
}
