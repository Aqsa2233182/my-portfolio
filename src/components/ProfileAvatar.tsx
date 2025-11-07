"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function PortfolioAvatar() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center text-center space-y-4"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Profile Image */}
      <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-pink-500 shadow-lg">
        <Image
          src="/images/profile.jpg" // 👉 yahan apni image ka path lagao (e.g. /aqsa.jpg)
          alt="Aqsa Rubab"
          fill
          className="object-cover"
        />
      </div>

      {/* Name + Title */}
      <div>
        <h1 className="text-3xl font-bold text-white">AQSA RUBAB</h1>
        <p className="text-pink-300 text-sm">Web Developer | Next.js Expert</p>
      </div>
    </motion.div>
  )
}
