import { motion } from "motion/react";
import { BookOpen, Globe, Trophy } from "lucide-react";

interface Proker {
  id: number;
  title: string;
  subtitle?: string;
  leader: string;
  description: string;
  icon: any;
  gradient: string;
  iconBg: string;
}

const prokers: Proker[] = [
  {
    id: 1,
    title: "PJ Study Club",
    leader: "Ketua Pelaksana: Siva Azzahra",
    description:
      "PJ StudyClub bertugas mengelola administrasi seluruh kegiatan studyclub serta mengawasi pelaksanaan nya agar berjalan sesuai ketentuan.",
    icon: BookOpen,
    gradient: "from-cyan-500 to-blue-500",
    iconBg: "bg-cyan-500/10",
  },
  {
    id: 2,
    title: "Publish Web HMTI",
    leader: "Ketua Pelaksana: Destra Kartika",
    description:
      "Website HMTI merupakan media resmi untuk publikasi kegiatan, informasi program kerja, dan dokumentasi organisasi. Platform ini menyediakan akses informasi yang cepat dan terstruktur serta menjadi sarana branding digital HMTI.",
    icon: Globe,
    gradient: "from-indigo-500 to-purple-500",
    iconBg: "bg-indigo-500/10",
  },
  {
    id: 3,
    title: "NITRO",
    subtitle: "National Information Technology Roll Out",
    leader: "Ketua Pelaksana: Hilmy Fadhil A",
    description:
      "NITRO merupakan event lomba IT berskala nasional yang diselenggarakan sebagai wadah inovasi dan kompetisi di bidang teknologi informasi.",
    icon: Trophy,
    gradient: "from-purple-500 to-pink-500",
    iconBg: "bg-purple-500/10",
  },
];

export function TimelineProker() {
  return (
    <section className="min-h-screen py-20 px-4 neon-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 neon-badge text-white text-sm rounded-full">
              Proker
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl mb-4 neon-text">Program Kerja</h2>
          <p className="text-lg text-muted">Departemen Riset dan Teknologi</p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical line - Thicker and with gradient */}
          <div
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 transform md:-translate-x-1/2 rounded-full"
            style={{
              background:
                "linear-gradient(180deg, var(--primary), var(--secondary))",
            }}
          />

          <div className="space-y-12">
            {prokers.map((proker, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={proker.id}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-y-0 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
                      className={`w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 p-1 shadow-lg`}
                    >
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                        <proker.icon
                          className={`w-7 h-7 bg-gradient-to-br from-cyan-500 to-blue-500 bg-clip-text text-transparent`}
                          strokeWidth={2.5}
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div
                    className={`md:flex md:items-center ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Spacer */}
                    <div className="hidden md:block md:w-1/2" />

                    {/* Card */}
                    <div className="md:w-1/2 ml-28 md:ml-0 md:px-12">
                      <motion.div
                        whileHover={{ scale: 1.02, y: -5 }}
                        transition={{ duration: 0.3 }}
                        className="relative group"
                      >
                        {/* Glow effect on hover */}
                        <div
                          className={`absolute -inset-1 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500`}
                          style={{
                            background: `linear-gradient(90deg, var(--primary), var(--secondary))`,
                          }}
                        ></div>

                        <div className="relative neon-card rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-transparent">
                          {/* Gradient accent bar */}
                          <div
                            className={`absolute top-0 left-0 w-2 h-full rounded-l-2xl`}
                            style={{
                              background: `linear-gradient(180deg, var(--primary), var(--secondary))`,
                            }}
                          ></div>

                          <div className="pl-4">
                            {/* Number badge removed */}

                            <h3 className="text-2xl md:text-3xl mb-2 neon-text">
                              {proker.title}
                            </h3>

                            {proker.subtitle && (
                              <p className="text-sm text-muted italic mb-3 border-l-2 border-slate-200 pl-3">
                                {proker.subtitle}
                              </p>
                            )}

                            <div
                              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg mb-4`}
                              style={{
                                background:
                                  "linear-gradient(90deg, rgba(51,153,255,0.08), rgba(0,191,255,0.08))",
                              }}
                            >
                              <div
                                className={`w-2 h-2 rounded-full`}
                                style={{
                                  background:
                                    "linear-gradient(90deg, var(--primary), var(--secondary))",
                                }}
                              ></div>
                              <p
                                className={`text-sm text-white`}
                                style={{ color: "#ffffff" }}
                              >
                                {proker.leader}
                              </p>
                            </div>

                            <p className="text-muted leading-relaxed">
                              {proker.description}
                            </p>

                            {/* Decorative corner */}
                            <div
                              className={`absolute bottom-4 right-4 w-12 h-12 bg-gradient-to-br ${proker.gradient} opacity-5 rounded-tl-3xl`}
                            ></div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 text-center"
        ></motion.div>
      </div>
    </section>
  );
}
