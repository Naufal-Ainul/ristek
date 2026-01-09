import { motion } from "motion/react";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";
import { Instagram, Linkedin, Github } from "lucide-react";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  email?: string;
  responsibilities: string[];
  isLeader?: boolean;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Siva Azzahra",
    role: "Ketua Departement Ristek",
    description: "Memimpin divisi riset dan teknologi",
    imageUrl:
      "https://res.cloudinary.com/dxjptcgdd/image/upload/f_auto/v1767652171/Foto_Struktural_Zara_zo8dyg.heic",
    email: "ahmad.rizki@ristek.com",
    responsibilities: [
      "Memimpin seluruh program kerja Ristek",
      "Koordinasi dengan departemen lain",
      "Membina dan mengembangkan anggota",
      "Manajemen sumber daya",
    ],
    isLeader: true,
  },
  {
    id: 2,
    name: "AFFAN FAJAR MAULANA",
    role: "Staff Departement Ristek",
    description:
      "Support program kerja dan memastikan timeline proyek berjalan sesuai rencana",
    imageUrl:
      "https://res.cloudinary.com/dxjptcgdd/image/upload/f_auto/v1767652171/Foto_Struktural_Affan_vforgn.heic",
    email: "siti.nur@ristek.com",
    responsibilities: [
      "Koordinasi program kerja",
      "Monitoring timeline proyek",
      "Backup ketua departemen",
      "Support seluruh program kerja",
    ],
  },
  {
    id: 3,
    name: "HILMY FADHIL ARIYANTO",
    role: "Staff Departement Ristek",
    description:
      "Bertanggung jawab atas pengembangan aplikasi dan sistem teknologi informasi",
    imageUrl:
      "https://res.cloudinary.com/dxjptcgdd/image/upload/f_auto/v1767652173/Foto_Struktural_Hilmy_igdvni.heic",
    email: "budi.santoso@ristek.com",
    responsibilities: [
      "Head of Nitro",
      "Competition Conceptor",
    ],
  },
  {
    id: 4,
    name: "DESTRA KARTIKA",
    role: "Staff Departement Ristek",
    description: "Bertanggung jawab atas pengembangan Website HMTI",
    imageUrl:
      "https://res.cloudinary.com/dxjptcgdd/image/upload/f_auto/v1767652173/Foto_Struktural_Destra_k6ogdi.heic",
    email: "dewi.lestari@ristek.com",
    responsibilities: [
      "Pengembangan aplikasi web",
      "Desain interface aplikasi",
      "Prototyping",
      "Usability testing",
    ],
  },
  {
    id: 5,
    name: "MUHAMMAD NAUFAL AINUL AZHAR",
    role: "Staff Departement Ristek",
    description:
      "Support program kerja",
    imageUrl:
      "https://res.cloudinary.com/dxjptcgdd/image/upload/f_auto/v1767652171/Foto_Struktural_Naufal_vwdhph.heic",
    email: "eko.prasetyo@ristek.com",
    responsibilities: [
      "Specialist support system",
    ],
  },
  {
    id: 6,
    name: "EKI HARI PRAYITNA",
    role: "Staff Departement Ristek",
    description: "Bertanggung jawab atas pengembangan Website HMTI",
    imageUrl:
      "https://res.cloudinary.com/dxjptcgdd/image/upload/f_auto/v1767652171/Foto_Struktural_Eki_zyispo.heic",
    email: "fitri.rama@ristek.com",
    responsibilities: [
      "Pengembangan aplikasi web",
      "Desain interface aplikasi",
      "Code review dan testing",
      "Dokumentasi teknis",
    ],
  },
];

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="perspective-1000"
    >
      <motion.div
        className="relative cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{
          duration: 0.6,
          type: "spring",
          stiffness: 100,
        }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front of card */}
        <Card
          className="overflow-hidden hover:shadow-2xl transition-shadow duration-300 backface-hidden neon-card glow-outline"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-transparent">
              <ImageWithFallback
                src={member.imageUrl}
                alt={member.name}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0.15))",
                }}
              />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-2xl mb-1 text-white">{member.name}</h3>
                <p className="text-sm mb-2 text-slate-300">{member.role}</p>
              </motion.div>
            </div>
          </div>
        </Card>

        {/* Back of card */}
        <Card
          className="absolute top-0 left-0 w-full h-full backface-hidden overflow-hidden neon-card glow-outline"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div
            className="h-full p-6 text-white flex flex-col justify-between"
            style={{
              background:
                "linear-gradient(180deg, rgba(51,153,255,0.12), rgba(0,191,255,0.06))",
            }}
          >
            <div>
              <h3 className="text-2xl mb-2 text-white">{member.name}</h3>
              <p className="text-sm text-slate-300 mb-4">{member.role}</p>
              <p className="text-sm mb-4 leading-relaxed opacity-90 text-white">
                {member.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm mb-2 opacity-75">Tanggung Jawab:</h4>
                <ul className="space-y-1">
                  {member.responsibilities.map((resp, idx) => (
                    <li key={idx} className="text-sm flex items-start gap-2">
                      <span className="text-accent-2 mt-1">•</span>
                      <span className="opacity-90 text-white">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-white/20">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-white/20 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-white/20 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-white/20 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                <Github className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export function TeamSection() {
  const leader = teamMembers.find((m) => m.isLeader);
  const staff = teamMembers.filter((m) => !m.isLeader);

  return (
    <section id="team-section" className="min-h-screen py-20 px-4 neon-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 neon-badge text-sm rounded-full">
              Tim Ristek
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl mb-4 neon-text">
            Struktur Departemen
          </h2>
          <p className="text-lg text-muted">
            Tim Ristek yang solid dan humble
          </p>
          <p className="text-sm text-muted mt-2 italic">
            *Klik kartu untuk melihat detail
          </p>
        </motion.div>

        {/* Leader Section */}
        {leader && (
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <div className="inline-block px-6 py-2 neon-badge text-white rounded-full shadow-lg mb-8">
                <span className="text-sm">Ketum</span>
              </div>
            </motion.div>

            <div className="flex justify-center">
              <div className="w-full max-w-sm">
                <MemberCard member={leader} index={0} />
              </div>
            </div>

            {/* Connector line */}
            <div className="flex justify-center my-8">
              <div
                className="w-1 h-16 rounded-full"
                style={{
                  background:
                    "linear-gradient(180deg, var(--primary), var(--secondary))",
                }}
              />
            </div>
          </div>
        )}

        {/* Staff Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <div className="inline-block px-6 py-2 neon-badge text-white rounded-full shadow-lg">
              <span className="text-sm">Staff</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {staff.map((member, index) => (
              <MemberCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
}
