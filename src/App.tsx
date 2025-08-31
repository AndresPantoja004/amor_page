import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Download, ImagePlus, Printer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/butoonx";
import jsPDF from "jspdf";

// Fecha de inicio de la relación
const START_DATE = "2024-11-30"; 

export default function AniversarioNueveMeses() {
  const [images, setImages] = useState<string[]>([
  "/assets/amor1.jpg",
  "/assets/amor2.jpg",
  "/assets/amor3.jpg",
  "/assets/amor4.jpg",
  "/assets/amor5.jpg",
  "/assets/amor6.jpg",
  "/assets/amorcito.jpg",
  "/assets/amorcito.jpg"
]);
  const [letter, setLetter] = useState<string>(defaultLetter);

  const daysTogether = useMemo(() => {
    const start = new Date(START_DATE);
    const now = new Date();
    const diff = Math.max(0, now.getTime() - start.getTime());
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  }, []);

function onFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
  const files = e.target.files;
  if (!files) return;

  const urls = Array.from(files).map((f) => URL.createObjectURL(f));
  setImages((prev) => [...prev, ...urls]);
}


  function downloadLetter() {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 40;

    // Fondo rosa claro
    doc.setFillColor(255, 228, 230);
    doc.rect(0, 0, pageWidth, doc.internal.pageSize.getHeight(), "F");

    // Título
    doc.setFont("times", "bolditalic");
    doc.setFontSize(24);
    doc.setTextColor(220, 20, 60); // color rosa fuerte
    doc.text("Carta para mi amor <3", pageWidth / 2, 80, { align: "center" });

    // Cuerpo de la carta
    doc.setFont("times", "italic");
    doc.setFontSize(14);
    doc.setTextColor(50, 20, 20); // color marrón suave

    const cleanLetter = letter.replace(/[\u{1F300}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{2600}-\u{26FF}]/gu, "");
doc.text(doc.splitTextToSize(cleanLetter, pageWidth - 2 * margin), margin, 120);

    const lines = doc.splitTextToSize(cleanLetter, pageWidth - 2 * margin);
    doc.text(lines, margin, 120);

    // Pie de página
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(220, 20, 60);
    doc.text("Con todo mi amor 💕", pageWidth / 2, doc.internal.pageSize.getHeight() - 50, { align: "center" });

    doc.save("Carta_para_mi_amor.pdf");
  }

  function printPage() {
    window.print();
  }

  function hola(){
    console.log("hola");
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 text-rose-900">
      <FloatingHearts />

      <main className="relative z-10 max-w-5xl mx-auto px-4 py-10 sm:py-16">
        {/* Encabezado amoroso */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full shadow-sm bg-white/70 backdrop-blur border border-white">
            <Heart className="w-5 h-5" />
            <span className="text-sm font-medium">Gracias por estos 9 meses, mi amor</span>
          </div>

          <h1 className="mt-5 text-4xl sm:text-6xl font-extrabold tracking-tight">
            Feliz mesiversario
            <span className="mx-2 text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">❤</span>
            contigo
          </h1>

          <p className="mt-4 text-base sm:text-lg text-rose-700 max-w-2xl mx-auto">
            Hoy celebramos 9 meses de risas, abrazos y aventuras. Gracias por hacer de lo simple algo extraordinario.
          </p>

          <div className="mt-6 text-sm text-rose-700">
            Llevamos <span className="font-semibold">{daysTogether}</span> días caminando juntitos (desde {START_DATE}).
          </div>
        </motion.section>

        {/* Collage de fotos */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-10 sm:mb-16"
        >
          <Card className="bg-white/80 backdrop-blur border-rose-100 shadow-xl">
            <CardHeader className="flex items-start justify-between gap-4">
              <CardTitle className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
                <span className="inline-flex w-8 h-8 rounded-full bg-rose-100 items-center justify-center"><Heart className="w-4 h-4"/></span>
                Nuestro collage de amor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between mb-4">
                <p className="text-sm text-rose-700/80">
                  Aqui podemos subir nuestras fotos jijiij.
                </p>

                {/* Botón que dispara el input */}
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={onFilesSelected}
                    className="hidden"
                    id="fileInput"
                  />
                  <Button
                    variant="secondary"
                    onClick={() => document.getElementById("fileInput")?.click()}
                    className="bg-rose-100 hover:bg-rose-200 text-rose-900"
                  >
                    <ImagePlus className="w-4 h-4 mr-2"/> Añadir fotos
                  </Button>
                </label>
              </div>

              {/* Mostrar collage */}
              {images.length === 0 ? (
                <div className="grid place-items-center rounded-2xl border border-dashed border-rose-200 p-10 bg-rose-50">
                  <p className="text-rose-700/80 text-sm">Aún no hay fotos. ¡Agrega algunas para armar su collage! 💞</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {images.map((src, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="relative overflow-hidden rounded-2xl shadow-md aspect-square group"
                    >
                      <img src={src} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition"/>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>

          </Card>
        </motion.section>

        {/* Carta de amor */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-10 sm:mb-16 print:break-before-page"
        >
          <Card className="bg-white/90 backdrop-blur border-rose-100 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl sm:text-3xl font-bold">Una carta para ti ❤️</CardTitle>
            </CardHeader>
            <CardContent>
              <textarea
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
                className="w-full h-64 sm:h-80 p-4 rounded-xl border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-300 bg-rose-50/60 text-rose-900 resize-vertical leading-7"
              />
              <div className="mt-4 flex flex-wrap gap-3">
                <Button onClick={printPage} className="bg-rose-500 hover:bg-rose-600">
                  <Printer className="w-4 h-4 mr-2"/> Imprimir
                </Button>
                <Button onClick={downloadLetter} variant="outline" className="border-rose-300">
                  <Download className="w-4 h-4 mr-2"/> Descargar carta
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        <footer className="py-8 text-center text-rose-700/80 text-sm">
          Hecho con mucho amor 💗
        </footer>
      </main>
    </div>
  );
}

// Corazones flotando
function FloatingHearts() {
  const hearts = Array.from({ length: 20 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 50, scale: 0.6 }}
          animate={{ opacity: [0, 1, 1, 0], y: [50, -40, -140, -220], x: [0, (i % 2 === 0 ? 1 : -1) * 30, (i % 2 === 0 ? 1 : -1) * 60, (i % 2 === 0 ? 1 : -1) * 90], scale: [0.6, 0.9, 1, 1] }}
          transition={{ duration: 6 + (i % 5), repeat: Infinity, delay: i * 0.2 }}
          className="absolute bottom-0 left-1/2"
          style={{ left: `${(i * 5) % 100}%` }}
        >
          <Heart className="w-5 h-5 text-rose-400" />
        </motion.div>
      ))}
    </div>
  );
}

const defaultLetter = `Hola mi amor 💖

Feliz 9 mesesss 🎉 ¡cómo pasa el tiempo!  
Aún me acuerdo cuando me llevaste al Chaulafán y ibas con ese vestido largooo, estaba bien bonitooo.  
Y te compré un agua de coco jijiji 😄 Todo romántico ❤️  

Me acuerdo de todo lo que hemos pasado, mi vida. Eres la mejor, te amo tanto en serio.  
Sé que este aniversario estamos alejados, pero eso no quita que yo te siga amando como la primera vez: nuestro primer beso, nuestro primer mes 💌  

Ya quiero que sea el año para comprar la velita y subir fotos JAJAJAJ 🎂  
Ya te voy a mandar tus 5 dolaritos cielo, pero ¡aguantaa! Te amo.  

Espero te guste la página, va a quedar allí un buen tiempo. Después podemos acomodarle más bonito.  
Perdóname por no darte más, yo sé que te mereces muchoooo 😢  
Ya te he de llevar algún regalito.  

Y cierto, ahora me haces mucho bullyng con tu abuelita mmmm... ya me voy a vengar jijijijijji 😎  

Te amo 💕, ojalá algún día conocer a tu abuelita, amor.  
Te amo, te amo y te amooo 😍  
Y ciertooooo, no te olvides que **TE AMO JIJIIJIJ** 💖`;

