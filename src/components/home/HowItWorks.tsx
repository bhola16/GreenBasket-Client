"use client";

import { motion } from "framer-motion";
import {
  Search,
  ShoppingCart,
  CreditCard,
  Truck,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Browse Groceries",
    description:
      "Explore our wide collection of fresh fruits, vegetables, and daily grocery essentials.",
    icon: Search,
  },
  {
    number: "02",
    title: "Add to Cart",
    description:
      "Choose your favorite products, select quantities, and add them to your shopping cart.",
    icon: ShoppingCart,
  },
  {
    number: "03",
    title: "Place Your Order",
    description:
      "Review your shopping cart, provide your delivery details, and complete your order securely.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Get Home Delivery",
    description:
      "Sit back and relax while we deliver your fresh groceries right to your doorstep.",
    icon: Truck,
  },
];

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-green-50/80 py-8 dark:bg-green-950/10 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-900/40 dark:text-green-400">
            Simple & Convenient
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
            How It <span className="text-green-600">Works</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-600 dark:text-muted-foreground sm:text-lg">
            Getting your daily groceries has never been easier. Follow four
            simple steps and enjoy fresh products at your doorstep.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Connecting line */}
          <div className="absolute left-[12%] right-[12%] top-10 hidden border-t-2 border-dashed border-green-200 dark:border-green-900 lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative z-10 flex flex-col items-center text-center">
                <div className="relative mb-7">
                  <div className="flex size-20 items-center justify-center rounded-2xl border-4 border-white bg-green-600 text-white shadow-lg shadow-green-600/20 dark:border-background">
                    <Icon size={32} strokeWidth={1.8} />
                  </div>

                  <span className="absolute -right-3 -top-3 flex size-9 items-center justify-center rounded-full border-2 border-white bg-orange-500 text-xs font-bold text-white dark:border-background">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-xs text-sm leading-7 text-gray-600 dark:text-muted-foreground">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <ArrowRight
                    size={20}
                    className="mt-5 hidden text-green-500 lg:block"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
