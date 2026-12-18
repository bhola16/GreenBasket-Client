"use client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ShieldCheck,
  Truck,
  Wallet,
} from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Fresh & Quality Products",
    description:
      "We carefully select fresh fruits, vegetables, and everyday groceries to ensure the best quality for your family.",
    color:
      "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400",
  },
  {
    icon: Wallet,
    title: "Affordable Prices",
    description:
      "Enjoy competitive prices, exclusive discounts, and great deals on your favorite grocery essentials.",
    color:
      "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400",
  },
  {
    icon: Truck,
    title: "Fast Home Delivery",
    description:
      "Get your groceries delivered to your doorstep quickly and conveniently without leaving your home.",
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment System",
    description:
      "Shop with confidence using our secure payment process that keeps your transactions protected.",
    color:
      "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
  },
];

export function WhyWeChoose() {
  return (
    <section className="relative overflow-hidden py-5 bg-green-50/80  dark:bg-green-950/10 sm:py-10">
      <div className="absolute -left-32 top-20 size-72 rounded-full bg-green-100/50 blur-3xl dark:bg-green-900/10" />
      <div className="absolute -right-32 bottom-10 size-72 rounded-full bg-lime-100/50 blur-3xl dark:bg-lime-900/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-900/40 dark:text-green-400">
            Why Shop With Us?
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
            Why Choose <span className="text-green-600">GreenBasket?</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-600 dark:text-muted-foreground sm:text-lg">
            We make grocery shopping simple, affordable, and convenient.
            Discover why GreenBasket is the perfect choice for your everyday
            grocery needs.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
                className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-shadow duration-300 hover:border-green-200 hover:shadow-xl dark:border-border dark:bg-card dark:hover:border-green-800">
                <div
                  className={`mb-6 flex size-14 items-center justify-center rounded-2xl ${benefit.color} transition-transform duration-300 group-hover:scale-110`}>
                  <Icon size={28} strokeWidth={1.8} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-muted-foreground">
                  {benefit.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-600">
                  GreenBasket Promise
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
