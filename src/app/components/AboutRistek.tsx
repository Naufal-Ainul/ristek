import { motion } from "motion/react";
import { Lightbulb, Users, Target, TrendingUp } from "lucide-react";

const highlights = [
  {
    icon: Lightbulb,
    label: "Riset & Inovasi",
  },
  {
    icon: Users,
    label: "Literasi Teknologi",
  },
  {
    icon: Target,
    label: "Pengembangan Skill",
  },
  {
    icon: TrendingUp,
    label: "Budaya Penelitian",
  },
];

export function AboutRistek() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 neon-bg relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: "10%", left: "5%" }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ bottom: "10%", right: "5%" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 neon-badge text-sm rounded-full">
              Tentang Ristek
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl mb-6 neon-text">
            Profil Departemen
          </h2>
        </motion.div>

        {/* Main content card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Glow effect */}
          <div className="absolute -inset-1 neon-badge rounded-3xl blur opacity-20"></div>

          <div className="relative neon-card p-8 md:p-12 rounded-3xl">
            <div className="absolute top-0 left-0 w-full h-full rounded-3xl" />

            <div className="relative">
              <p className="text-lg md:text-xl text-white leading-relaxed mb-8">
                Departemen Riset dan Teknologi berfokus pada pengembangan riset,
                inovasi, dan literasi teknologi di lingkungan himpunan.
                Departemen ini menyelenggarakan berbagai program untuk
                meningkatkan kemampuan akademik dan teknis mahasiswa, sekaligus
                mendorong terciptanya budaya penelitian dan pengembangan
                teknologi.
              </p>

              {/* Highlights grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="relative group"
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition duration-300"></div>
                    <div className="relative bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 p-4 rounded-xl text-center hover:border-cyan-500/50 transition-colors duration-300">
                      <item.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                      <p className="text-sm text-muted">{item.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute top-10 right-10 w-20 h-20 border-2 border-cyan-500/20 rounded-lg rotate-12 hidden lg:block"></div>
        <div className="absolute bottom-10 left-10 w-16 h-16 border-2 border-purple-500/20 rounded-full hidden lg:block"></div>
      </div>
    </section>
  );
}
