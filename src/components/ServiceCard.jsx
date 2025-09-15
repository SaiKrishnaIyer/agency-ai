import React, { useState } from 'react'
// eslint-disable-next-line no-unused-vars
import{ motion } from "motion/react"

const ServiceCard = ({ service }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setPosition({ x, y })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true }}
      className="relative max-w-lg m-2 sm:m-4 rounded-xl p-[2px] transition-all duration-300"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onMouseMove={handleMouseMove}
      style={{
        background: visible
          ? `radial-gradient(
              400px circle at ${position.x}px ${position.y}px,
              rgba(59,130,246,1),   /* blue-500 */
              rgba(99,102,241,0.8), /* indigo-500 */
              rgba(139,92,246,0.6), /* purple-500 */
              transparent 80%
            )`
          : "transparent",
      }}
    >
      {/* Inner card */}
      <div className="relative overflow-hidden rounded-xl bg-white dark:bg-gray-900 shadow-xl transition-colors duration-300">
        <div className="flex items-center gap-10 p-8 relative z-10">
          <div className="bg-gray-100 dark:bg-gray-700 rounded-full">
            <img
              src={service.icon}
              alt=""
              className="max-w-24 bg-white dark:bg-gray-900 rounded-full m-2"
            />
          </div>
          <div className="flex-1">
            <h3 className="font-bold">{service.title}</h3>
            <p className="text-sm mt-2">{service.description}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ServiceCard
