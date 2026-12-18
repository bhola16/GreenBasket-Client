"use client";

import { motion } from "framer-motion";
import {
  Apple,
  ArrowRight,
  Carrot,
  Heart,
  Leaf,
  ShieldCheck,
  ShoppingBasket,
  Sparkles,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const highlights = [
  { icon: Truck, label: "Fast Delivery" },
  { icon: ShieldCheck, label: "Secure Shopping" },
  { icon: Heart, label: "Freshness Guaranteed" },
];

export function CallToAction() {
  return (
    <section className="relative overflow-hidden px-4 py-10 bg-green-50/80  dark:bg-green-950/10 sm:px-6 sm:py-16 lg:px-8">
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-40 top-0 size-96 rounded-full bg-green-200/30 blur-[100px] dark:bg-green-500/10" />
      <div className="pointer-events-none absolute -right-40 bottom-0 size-96 rounded-full bg-lime-200/40 blur-[100px] dark:bg-lime-500/10" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-green-700 via-green-800 to-emerald-950 px-6 py-14 shadow-2xl shadow-green-900/15 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -top-16 size-60 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-lime-400/10 blur-3xl" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-2 text-sm font-semibold text-lime-300 backdrop-blur-sm">
                <Sparkles size={16} />
                Your Fresh Grocery Journey Starts Here
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Good Food.
                <span className="block text-lime-300">Better Living.</span>
              </motion.h2>

              <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-green-50/80 sm:text-lg lg:mx-0">
                Make grocery shopping easier with GreenBasket. Discover fresh
                products, enjoy amazing deals, and get your everyday essentials
                delivered right to your doorstep.
              </p>

              {/* Action Buttons */}
              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                <Link
                  href="/shop"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-lime-400 px-8 py-4 font-bold text-green-950 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-xl">
                  <ShoppingBasket size={20} />
                  Explore Groceries
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15">
                  Join GreenBasket
                </Link>
              </div>

              {/* Highlights */}
              <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-4 lg:justify-start">
                {highlights.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 text-sm text-green-50/80">
                      <Icon size={17} className="text-lime-300" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto flex w-full max-w-sm items-center justify-center">
              {/* Glow */}
              <div className="absolute size-64 rounded-full bg-lime-400/20 blur-3xl sm:size-80" />

              {/* Main Basket */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative flex size-64 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-2xl backdrop-blur-xl sm:size-80">
                <div className="flex size-50 p-4 items-center justify-center rounded-full bg-gradient-to-br from-lime-300 to-green-400 shadow-xl shadow-green-950/30 sm:size-56">
                  <Image
                    src="/images/greenBasket.png"
                    alt="Green Basket Logo"
                    width={332}
                    height={332}
                    className="size-full object-contain"
                  />
                </div>
              </motion.div>

              {/* Floating Grocery Icons */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -left-2 top-5 flex size-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-red-300 shadow-lg backdrop-blur-md sm:left-0 sm:size-20">
                <Apple size={36} />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0], rotate: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -right-2 top-12 flex size-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-orange-300 shadow-lg backdrop-blur-md sm:right-0 sm:size-20">
                <Carrot size={36} />
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-2 left-5 flex size-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-lime-300 shadow-lg backdrop-blur-md sm:bottom-0 sm:left-8 sm:size-16">
                <Leaf size={30} />
              </motion.div>

              {/* Freshness Badge */}
              <div className="absolute -bottom-4 right-0 rounded-2xl border border-white/20 bg-white px-4 py-3 shadow-xl sm:right-2">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      Fresh & Healthy
                    </p>
                    <p className="text-xs text-gray-500">Every single day</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
