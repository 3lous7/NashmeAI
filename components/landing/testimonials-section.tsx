"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLanguage } from "@/lib/language-context";

const testimonialsEn = [
  {
    name: "Dr. Ahmad Al-Rashid",
    role: "Dental Clinic Owner, Amman",
    avatar: "أح",
    content:
      "Nashme.Ai transformed how we handle appointments. Our no-show rate dropped by 60% and patient satisfaction is at an all-time high.",
    rating: 5,
  },
  {
    name: "Lina Haddad",
    role: "Restaurant Manager, Abdoun",
    avatar: "لي",
    content:
      "The ordering bot handles 70% of our takeout orders now. It's like having an extra staff member who never takes breaks.",
    rating: 5,
  },
  {
    name: "Omar Khalil",
    role: "Insta-Store Founder, Irbid",
    avatar: "عم",
    content:
      "Our conversion rate went up 3x after implementing Nashme. Customers love getting instant answers in their dialect!",
    rating: 5,
  },
];

const testimonialsAr = [
  {
    name: "د. أحمد الرشيد",
    role: "صاحب عيادة أسنان، عمّان",
    avatar: "أح",
    content:
      "نشامى غيّر طريقة إدارتنا للمواعيد. نسبة عدم الحضور انخفضت ٦٠٪ ورضا المرضى في أعلى مستوياته.",
    rating: 5,
  },
  {
    name: "لينا حداد",
    role: "مديرة مطعم، عبدون",
    avatar: "لي",
    content:
      "روبوت الطلبات يتعامل مع ٧٠٪ من طلبات التوصيل. مثل ما عندك موظف إضافي ما بياخذ استراحة!",
    rating: 5,
  },
  {
    name: "عمر خليل",
    role: "مؤسس متجر إنستا، إربد",
    avatar: "عم",
    content:
      "معدل التحويل زاد ٣ أضعاف بعد تطبيق نشامى. الزبائن بحبوا الردود الفورية باللهجة الأردنية!",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const { language, isRTL } = useLanguage();
  const testimonials = language === "en" ? testimonialsEn : testimonialsAr;

  return (
    <section id="testimonials" className="py-24 relative" dir={isRTL ? "rtl" : "ltr"}>
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-primary font-medium">
              {language === "en" ? "Testimonials" : "آراء العملاء"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {language === "en" ? "Loved by Businesses in Jordan" : "محبوب من الأعمال في الأردن"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "en"
              ? "Join businesses across Jordan already using Nashme.Ai to transform their customer engagement."
              : "انضم للأعمال في كل أنحاء الأردن التي تستخدم نشامى لتحويل تواصلها مع العملاء."
            }
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={`${testimonial.name}-star-${i}`}
                    className="w-5 h-5 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground mb-6 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={`/placeholder-${testimonial.avatar.toLowerCase()}.jpg`} alt={testimonial.name} />
                  <AvatarFallback className="bg-primary/20 text-primary">
                    {testimonial.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
