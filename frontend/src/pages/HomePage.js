import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { 
  ArrowRight, 
  Award, 
  Users, 
  Building2, 
  Rocket,
  Phone,
  Truck,
  Brain,
  ChevronRight
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../context/LanguageContext';
import servicesData from '../data/services.json';
import WizardSection from '../components/WizardSection';

const HomePage = () => {
  const { t, getLocalizedValue, isRTL } = useLanguage();
  
  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Service Universe */}
      <ServiceUniverse />
      
      {/* Category Overviews */}
      <CategoryOverviews />
      
      {/* Find My Solution Wizard */}
      <WizardSection />
      
      {/* Success Stories */}
      <SuccessStoriesSection />
      
      {/* Process Section */}
      <ProcessSection />
      
      {/* Blog Preview */}
      <BlogPreviewSection />
      
      {/* Final CTA */}
      <FinalCTASection />
    </div>
  );
};

const HeroSection = () => {
  const { t, isRTL } = useLanguage();
  
  const floatingCards = [
    { name: 'MUQEEM', color: '#2563EB', delay: 0 },
    { name: 'TAMM', color: '#2563EB', delay: 0.2 },
    { name: 'BAYZAT', color: '#7C3AED', delay: 0.4 },
    { name: 'RASID', color: '#10B981', delay: 0.6 },
    { name: 'Cloud PBX', color: '#F97316', delay: 0.8 },
    { name: 'Kaleem AI', color: '#D946EF', delay: 1 },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden hero-section" data-testid="hero-section">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient"></div>
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1663900108404-a05e8bf82cda?crop=entropy&cs=srgb&fm=jpg&q=85)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-sara-navy/90 via-sara-navy/80 to-sara-navy"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <Badge variant="outline" className="text-sara-cyan border-sara-cyan/30 bg-sara-cyan/10">
              {t('hero.eyebrow')}
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-foreground leading-tight">
              {t('hero.title')}
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/contact">
                <Button 
                  size="lg" 
                  className="bg-sara-cyan hover:bg-sara-cyanHover text-white rounded-full px-8 shadow-lg shadow-sara-cyan/30"
                  data-testid="hero-cta-primary"
                >
                  {t('hero.cta')}
                  <ArrowRight className={`w-4 h-4 ms-2 ${isRTL ? 'rotate-180' : ''}`} />
                </Button>
              </Link>
              <Link to="/services">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full px-8"
                  data-testid="hero-cta-secondary"
                >
                  {t('hero.ctaSecondary')}
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-sara-cyan" />
                <span className="text-sm text-muted-foreground">{t('hero.stats.years')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-sara-cyan" />
                <span className="text-sm text-muted-foreground">{t('hero.stats.clients')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-sara-cyan" />
                <span className="text-sm text-muted-foreground">{t('hero.stats.partners')}</span>
              </div>
            </div>
          </motion.div>

          {/* Right - Animated Control Deck */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Central Card */}
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <motion.div
                className="absolute inset-0 rounded-3xl glass border border-white/10 p-6 flex flex-col items-center justify-center"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src="https://customer-assets.emergentagent.com/job_command-center-sa/artifacts/fwhjuivt_logo-1-2048x531.png"
                  alt="SARA"
                  className="h-16 mb-4"
                />
                <h3 className="text-lg font-semibold text-foreground mb-2">Command Center</h3>
                <div className="grid grid-cols-3 gap-4 w-full mt-4">
                  <StatCard value="20K+" label="Clients" />
                  <StatCard value="99%" label="Uptime" />
                  <StatCard value="24/7" label="Support" />
                </div>
              </motion.div>

              {/* Floating Service Cards */}
              {floatingCards.map((card, index) => (
                <motion.div
                  key={card.name}
                  className="absolute floating-card"
                  style={{
                    top: `${15 + Math.sin(index * 1.05) * 35}%`,
                    left: index % 2 === 0 ? '-15%' : 'auto',
                    right: index % 2 !== 0 ? '-15%' : 'auto',
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: card.delay, duration: 0.5 }}
                >
                  <div 
                    className="px-4 py-2 rounded-full glass text-sm font-medium"
                    style={{ borderColor: card.color, borderWidth: 1 }}
                  >
                    <span style={{ color: card.color }}>{card.name}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1">
          <div className="w-1.5 h-2.5 bg-sara-cyan rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const StatCard = ({ value, label }) => (
  <div className="text-center">
    <p className="text-xl font-bold text-sara-cyan">{value}</p>
    <p className="text-xs text-muted-foreground">{label}</p>
  </div>
);

const ServiceUniverse = () => {
  const { t, getLocalizedValue, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const icons = {
    'advanced-solutions-technology': Rocket,
    'government-portals': Building2,
    'hr-performance': Users,
    'fleet-management': Truck,
    'telecom': Phone,
    'ai-solutions': Brain,
  };

  return (
    <section ref={ref} className="py-24 bg-background relative overflow-hidden" data-testid="service-universe-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="text-sara-cyan border-sara-cyan/30 bg-sara-cyan/10 mb-4">
            Smart Solutions Hub
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            {t('serviceUniverse.title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('serviceUniverse.subtitle')}
          </p>
        </motion.div>

        {/* Service Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {servicesData.categories.map((category, index) => {
            const Icon = icons[category.id] || Rocket;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Link
                  to={`/services/${category.slug}`}
                  className="block group"
                  data-testid={`service-universe-${category.id}`}
                >
                  <div 
                    className="relative p-6 rounded-2xl bg-card border border-border hover:border-opacity-50 transition-all duration-300 h-full"
                    style={{ '--category-color': category.color }}
                  >
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${category.color}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: category.color }} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-opacity-90">
                      {getLocalizedValue(category.name)}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {getLocalizedValue(category.description)}
                    </p>
                    <div className="mt-4 flex items-center text-sm font-medium group-hover:translate-x-1 transition-transform" style={{ color: category.color }}>
                      {category.services.length} services
                      <ChevronRight className={`w-4 h-4 ms-1 ${isRTL ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const CategoryOverviews = () => {
  const { getLocalizedValue, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-24 bg-sara-surface" data-testid="category-overviews-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {servicesData.categories.slice(0, 3).map((category, categoryIndex) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: categoryIndex * 0.2, duration: 0.6 }}
            className="mb-16 last:mb-0"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div 
                  className="w-2 h-12 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <div>
                  <h3 className="text-2xl font-bold font-heading text-foreground">
                    {getLocalizedValue(category.name)}
                  </h3>
                  <p className="text-muted-foreground">
                    {getLocalizedValue(category.description)}
                  </p>
                </div>
              </div>
              <Link to={`/services/${category.slug}`}>
                <Button variant="ghost" className="group" style={{ color: category.color }}>
                  View all
                  <ChevronRight className={`w-4 h-4 ms-1 group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180' : ''}`} />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.services.map((service, serviceIndex) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: categoryIndex * 0.2 + serviceIndex * 0.1, duration: 0.4 }}
                >
                  <Link 
                    to={`/service/${service.slug}`}
                    className="block group"
                    data-testid={`service-card-${service.id}`}
                  >
                    <div className="p-6 rounded-xl bg-card border border-border hover:border-opacity-50 transition-all duration-300 h-full service-card">
                      <h4 className="font-semibold text-foreground mb-2 group-hover:text-sara-cyan transition-colors">
                        {getLocalizedValue(service.name)}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {getLocalizedValue(service.shortDesc)}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <Badge 
                            key={tag} 
                            variant="secondary" 
                            className="text-xs"
                            style={{ backgroundColor: `${category.color}15`, color: category.color }}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const SuccessStoriesSection = () => {
  const { t, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stories = [
    {
      id: 1,
      client: 'Major Logistics Company',
      industry: 'Transportation',
      challenge: 'Manual fleet tracking causing delays',
      solution: 'RASID Implementation',
      result: '40% reduction in operational costs',
    },
    {
      id: 2,
      client: 'Enterprise Healthcare Group',
      industry: 'Healthcare',
      challenge: 'Complex HR and payroll management',
      solution: 'BAYZAT Integration',
      result: '60% time saved on HR tasks',
    },
    {
      id: 3,
      client: 'Government Contractor',
      industry: 'Construction',
      challenge: 'Visa compliance issues',
      solution: 'MUQEEM Services',
      result: '100% compliance achieved',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-background" data-testid="success-stories-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            {t('successStoriesSection.title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('successStoriesSection.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="success-card"
            >
              <div className="p-6 rounded-2xl bg-card border border-border h-full flex flex-col">
                <Badge variant="outline" className="w-fit mb-4">{story.industry}</Badge>
                <h4 className="font-semibold text-foreground mb-2">{story.client}</h4>
                <div className="space-y-3 flex-1">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Challenge</p>
                    <p className="text-sm text-foreground">{story.challenge}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Solution</p>
                    <p className="text-sm text-sara-cyan">{story.solution}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Result</p>
                    <p className="text-sm font-semibold text-green-500">{story.result}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/success-stories">
            <Button variant="outline" className="rounded-full">
              {t('successStoriesSection.viewAll')}
              <ArrowRight className={`w-4 h-4 ms-2 ${isRTL ? 'rotate-180' : ''}`} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const { t, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { key: 'discover', icon: '🔍' },
    { key: 'design', icon: '✏️' },
    { key: 'train', icon: '🚀' },
    { key: 'optimize', icon: '📈' },
  ];

  return (
    <section ref={ref} className="py-24 bg-sara-surface" data-testid="process-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            {t('process.title')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              onClick={() => setActiveStep(index)}
              className="cursor-pointer"
            >
              <div 
                className={`p-6 rounded-2xl border transition-all duration-300 ${
                  activeStep === index 
                    ? 'bg-sara-cyan/10 border-sara-cyan' 
                    : 'bg-card border-border hover:border-sara-cyan/50'
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${
                      activeStep === index ? 'bg-sara-cyan text-white' : 'bg-muted'
                    }`}
                  >
                    {index + 1}
                  </div>
                  <span className="text-2xl">{step.icon}</span>
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  {t(`process.steps.${step.key}.title`)}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {t(`process.steps.${step.key}.description`)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BlogPreviewSection = () => {
  const { t, isRTL } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const posts = [
    {
      id: 1,
      title: 'How MUQEEM Simplifies Visa Management for Saudi Businesses',
      excerpt: 'Learn how our government portal integration streamlines expatriate management...',
      category: 'Government',
      image: 'https://images.pexels.com/photos/29546669/pexels-photo-29546669.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    },
    {
      id: 2,
      title: 'The Future of HR: AI-Powered Workforce Management',
      excerpt: 'Discover how AI is transforming human resources in Saudi enterprises...',
      category: 'AI & Technology',
      image: 'https://images.unsplash.com/photo-1644350341494-2ddc19a69c8e?crop=entropy&cs=srgb&fm=jpg&q=85',
    },
    {
      id: 3,
      title: 'Fleet Optimization: Reducing Costs by 40%',
      excerpt: 'Case study on how RASID helped a logistics company optimize operations...',
      category: 'Fleet Management',
      image: 'https://images.pexels.com/photos/35501717/pexels-photo-35501717.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-background" data-testid="blog-preview-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-2">
              {t('blog.title')}
            </h2>
            <p className="text-muted-foreground">{t('blog.subtitle')}</p>
          </div>
          <Link to="/blogs" className="hidden md:block">
            <Button variant="outline" className="rounded-full">
              {t('blog.viewAll')}
              <ArrowRight className={`w-4 h-4 ms-2 ${isRTL ? 'rotate-180' : ''}`} />
            </Button>
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="blog-card group"
            >
              <Link to={`/blogs/${post.id}`}>
                <div className="rounded-2xl overflow-hidden bg-card border border-border">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover blog-image"
                    />
                  </div>
                  <div className="p-6">
                    <Badge variant="secondary" className="mb-3">{post.category}</Badge>
                    <h4 className="font-semibold text-foreground mb-2 group-hover:text-sara-cyan transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                    <div className="mt-4 flex items-center text-sara-cyan text-sm font-medium">
                      {t('blog.readArticle')}
                      <ArrowRight className={`w-4 h-4 ms-1 group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link to="/blogs">
            <Button variant="outline" className="rounded-full">
              {t('blog.viewAll')}
              <ArrowRight className={`w-4 h-4 ms-2 ${isRTL ? 'rotate-180' : ''}`} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

const FinalCTASection = () => {
  const { t, isRTL } = useLanguage();
  
  return (
    <section className="py-24 bg-gradient-to-br from-sara-navy via-sara-surface to-sara-navy cta-glow" data-testid="final-cta-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
            {t('cta.title')}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button 
                size="lg" 
                className="bg-sara-cyan hover:bg-sara-cyanHover text-white rounded-full px-8 shadow-lg shadow-sara-cyan/30"
                data-testid="final-cta-button"
              >
                {t('cta.button')}
                <ArrowRight className={`w-4 h-4 ms-2 ${isRTL ? 'rotate-180' : ''}`} />
              </Button>
            </Link>
            <a href="tel:+966123456789">
              <Button size="lg" variant="outline" className="rounded-full px-8">
                <Phone className="w-4 h-4 me-2" />
                {t('cta.call')}
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HomePage;
