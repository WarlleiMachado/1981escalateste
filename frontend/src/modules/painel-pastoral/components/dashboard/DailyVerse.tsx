import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import { Quote } from 'lucide-react';

const verses = [
  { text: "Tudo posso naquele que me fortalece.", ref: "Filipenses 4:13" },
  { text: "O Senhor é o meu pastor, nada me faltará.", ref: "Salmos 23:1" },
  { text: "Porque sou eu que conheço os planos que tenho para vocês, diz o Senhor.", ref: "Jeremias 29:11" },
  { text: "Busquem, pois, em primeiro lugar o Reino de Deus e a sua justiça.", ref: "Mateus 6:33" },
  { text: "Sejam fortes e corajosos. Não tenham medo.", ref: "Josué 1:9" }
];

const DailyVerse: React.FC = () => {
  const [verse, setVerse] = useState(verses[0]);

  useEffect(() => {
    // Pick a verse based on the day of the year to be consistent throughout the day
    const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    setVerse(verses[dayOfYear % verses.length]);
  }, []);

  return (
    <Card className="bg-gradient-to-r from-accent to-accent-dark text-accent-text relative overflow-hidden !border-none">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Quote size={80} />
      </div>
      <div className="relative z-10">
        <h3 className="text-sm font-semibold uppercase tracking-wider opacity-80 mb-2">Versículo do Dia</h3>
        <p className="text-xl md:text-2xl italic mb-4">"{verse.text}"</p>
        <p className="text-right font-medium">— {verse.ref}</p>
      </div>
    </Card>
  );
};

export default DailyVerse;
