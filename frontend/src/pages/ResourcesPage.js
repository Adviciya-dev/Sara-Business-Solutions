import { motion } from 'framer-motion';
import { ArrowRight, Download, FileText, Video, BookOpen } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../context/LanguageContext';

const ResourcesPage = () => {
  const { t, isRTL } = useLanguage();

  const resources = [
    {
      id: 1,
      title: isRTL ? 'دليل مقيم الشامل' : 'MUQEEM Complete Guide',
      type: isRTL ? 'كتاب إلكتروني' : 'E-Book',
      icon: BookOpen,
      description: isRTL ? 'دليل شامل لإدارة التأشيرات والإقامة' : 'Comprehensive guide to visa and residence management',
    },
    {
      id: 2,
      title: isRTL ? 'قائمة تدقيق الموارد البشرية' : 'HR Compliance Checklist',
      type: isRTL ? 'قائمة تدقيق' : 'Checklist',
      icon: FileText,
      description: isRTL ? 'قائمة كاملة للامتثال لقوانين العمل السعودية' : 'Complete checklist for Saudi labor law compliance',
    },
    {
      id: 3,
      title: isRTL ? 'عرض راصد التوضيحي' : 'RASID Demo Video',
      type: isRTL ? 'فيديو' : 'Video',
      icon: Video,
      description: isRTL ? 'شاهد كيف يعمل نظام تتبع الأسطول' : 'See how our fleet tracking system works',
    },
    {
      id: 4,
      title: isRTL ? 'دليل SEO للسوق السعودي' : 'SEO Guide for Saudi Market',
      type: isRTL ? 'كتاب إلكتروني' : 'E-Book',
      icon: BookOpen,
      description: isRTL ? 'استراتيجيات تحسين محركات البحث المحلية' : 'Local search optimization strategies',
    },
    {
      id: 5,
      title: isRTL ? 'قالب ROI للأسطول' : 'Fleet ROI Calculator Template',
      type: isRTL ? 'قالب' : 'Template',
      icon: FileText,
      description: isRTL ? 'احسب العائد على الاستثمار من إدارة الأسطول' : 'Calculate your fleet management ROI',
    },
    {
      id: 6,
      title: isRTL ? 'ندوة الذكاء الاصطناعي في الأعمال' : 'AI in Business Webinar',
      type: isRTL ? 'فيديو' : 'Video',
      icon: Video,
      description: isRTL ? 'تسجيل ندوة عن تطبيقات الذكاء الاصطناعي' : 'Recording of our AI applications webinar',
    },
  ];

  return (
    <div className="min-h-screen pt-24" data-testid="resources-page">
      {/* Hero */}
      <section className="py-16 bg-sara-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Badge variant="outline" className="text-sara-cyan border-sara-cyan/30 bg-sara-cyan/10 mb-4">
              {t('nav.resources')}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6">
              {isRTL ? 'مركز الموارد' : 'Resource Center'}
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {isRTL 
                ? 'أدوات مجانية وأدلة ومحتوى تعليمي لمساعدتك على النجاح.'
                : 'Free tools, guides, and educational content to help you succeed.'
              }
            </p>
          </motion.div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group"
                >
                  <div className="p-6 rounded-2xl bg-card border border-border hover:border-sara-cyan/50 transition-all duration-300 h-full flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-sara-cyan/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-sara-cyan" />
                      </div>
                      <Badge variant="secondary">{resource.type}</Badge>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-sara-cyan transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-6 flex-1">
                      {resource.description}
                    </p>
                    <Button variant="outline" className="w-full group-hover:bg-sara-cyan/10">
                      <Download className="w-4 h-4 me-2" />
                      {isRTL ? 'تحميل' : 'Download'}
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;
