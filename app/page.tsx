"use client";

import React, { useState } from 'react';
import { Shield, Search, Microscope, Activity, MessageSquare, Compass, Map, BookOpen, Wind, X } from 'lucide-react';

const characters = [
  {
    id: 1,
    name: "Fabio Oliveira",
    role: "Ex-Guarda Imperial",
    image: "/personagens/fabio.jpg", 
    icon: <Shield className="w-6 h-6" />,
    description: "Um homem de postura rígida e olhar focado, na casa dos 40 anos. Seu bigode é impecavelmente aparado, e ele se veste com precisão militar.",
    belief: "Acredita fervorosamente no progresso e na ordem.",
    place: "Ponte de Alcantara em Lisboa.",
    item: "Instrumentos de desenho alemães.",
    scar: "Cicatrizes de queimadura de pólvora na mão esquerda.",
    phobia: "Fobia de desabamentos. Mania de verificar o relógio."
  },
  {
    id: 2,
    name: "Camila Albuquerque",
    role: "Agente de Inquérito Privado",
    image: "/personagens/camila.jpg",
    icon: <Search className="w-6 h-6" />,
    description: "Aparência discreta, olhos penetrantes. Devota da lógica e da razão em uma era de superstição.",
    belief: "Todo mistério é um quebra-cabeça de observação e dedução.",
    place: "Escritório abarrotado no Porto.",
    item: "Lupa com cabo de marfim.",
    scar: "Reputação manchada por machismo institucional.",
    phobia: "Fobia de multidões. Mania de anotar tudo."
  },
  {
    id: 3,
    name: "Rosangela Pacheco",
    role: "Filósofa Natural - Geóloga",
    image: "/personagens/rosangela.jpg",
    icon: <Microscope className="w-6 h-6" />,
    description: "Geóloga que desafia convenções. Acredita que a história do mundo está escrita nas pedras.",
    belief: "Seguidora das ideias de Charles Lyell.",
    place: "Museu de História Natural de Paris.",
    item: "Fóssil de amonite perfeitamente preservado.",
    scar: "Desprezo enfrentado no mundo acadêmico masculino.",
    phobia: "Mania de coletar e etiquetar pedras."
  },
  {
    id: 4,
    name: "Emerson Costa",
    role: "Operador de Máquina a Vapor",
    image: "/personagens/emerson.jpg",
    icon: <Activity className="w-6 h-6" />,
    description: "Corpulento e musculoso. Rosto manchado de graxa. Acredita na força do vapor e do ferro.",
    belief: "Se a alavanca for grande o suficiente, você move o mundo.",
    place: "Pátio de ferrovias.",
    item: "Chave inglesa pesada e customizada.",
    scar: "Cicatriz de explosão de válvula no antebraço.",
    phobia: "Claustrofobia. Mania de cuspir nas mãos."
  },
  {
    id: 5,
    name: "Luiza Barreto",
    role: "Naturalista e Ilustradora",
    image: "/personagens/luiza.jpg",
    icon: <Compass className="w-6 h-6" />,
    description: "Jovem e enérgica. Vê a natureza como a mais pura expressão da criação divina.",
    belief: "A natureza é uma tapeçaria que precisa ser catalogada.",
    place: "Jardim Botânico de Coimbra.",
    item: "Conjunto de aquarelas francesas.",
    scar: "Arranhões de plantas espinhosas.",
    phobia: "Teratofobia (medo de monstros). Mania de desenhar insetos."
  },
  {
    id: 6,
    name: "Maria Hernandez",
    role: "Enfermeira de Campo",
    image: "/personagens/maria.jpg",
    icon: <Activity className="w-6 h-6" />,
    description: "Semblante sereno. Fé na capacidade de aliviar a dor através da higiene e ervas.",
    belief: "A higiene é uma forma de oração.",
    place: "Enfermaria de caridade em Lisboa.",
    item: "Diário médico de seu pai.",
    scar: "Mãos ressecadas por soda cáustica e álcool.",
    phobia: "Fobia de germes. Mania de limpar instrumentos."
  },
  {
    id: 7,
    name: "Matheus Diniz",
    role: "Investigador Social",
    image: "/personagens/matheus.jpg",
    icon: <MessageSquare className="w-6 h-6" />,
    description: "Um camaleão social. Cínico, acredita que todos têm um segredo e um preço.",
    belief: "A verdade não é algo a ser descoberto, mas negociado.",
    place: "Docas do Rio de Janeiro.",
    item: "Baralho de cartas sutilmente marcado.",
    scar: "Cicatriz de faca acima da sobrancelha.",
    phobia: "Pavor de confinamento. Mania de ouvir conversas."
  },
  {
    id: 8,
    name: "Hélio Fernando",
    role: "Prospector e Bandeirante",
    image: "/personagens/helio.jpg",
    icon: <Map className="w-6 h-6" />,
    description: "Pele curtida pelo sol. Entende a terra como um ser vivo e perigoso.",
    belief: "Desconfia de homens de livros e cidades.",
    place: "Serras de Minas Gerais.",
    item: "Surrada bolsa de couro para pepitas.",
    scar: "Falta a ponta do dedo (picada de jararaca).",
    phobia: "Agorafobia em cidades. Mania de farejar o ar."
  },
  {
    id: 9,
    name: "Tauã Araújo",
    role: "Guia e Mateiro",
    image: "/personagens/taua.jpg",
    icon: <Wind className="w-6 h-6" />,
    description: "Graça silenciosa. Vê a civilização como uma doença que envenena a terra.",
    belief: "Acredita nos espíritos da floresta.",
    place: "Cachoeira na Mata Atlântica.",
    item: "Amuleto de dente de onça.",
    scar: "Escarificações rituais no peito.",
    phobia: "Fobia de navios a vapor. Mania de provar a terra."
  },
  {
    id: 10,
    name: "Vinícius Dos Santos",
    role: "Antropólogo e Linguista",
    image: "/personagens/vinicius.jpg",
    icon: <BookOpen className="w-6 h-6" />,
    description: "Acadêmico com crise de fé. Busca entender as culturas que estão sendo destruídas.",
    belief: "Sente-se um fantasma entre dois mundos.",
    place: "Ruínas de missão jesuíta no Paraguai.",
    item: "Diário com poesias e confissões.",
    scar: "Angústia existencial profunda.",
    phobia: "Atelofobia (medo da imperfeição). Mania de registrar tudo."
  }
];

export default function RPGInterface() {
  const [selectedChar, setSelectedChar] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8 font-serif">
      {/* Header */}
      <header className="max-w-6xl mx-auto text-center mb-12 border-b border-slate-800 pb-8">
        <h1 className="text-5xl font-bold text-red-900 mb-4 tracking-tighter">O MISTÉRIO DA ILHA DE FOCILLIS</h1>
        <p className="text-slate-400 italic">"Call of Cthulhu - Seleção de Investigadores"</p>
      </header>

      {/* Grid de Personagens */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {characters.map((char) => (
          <button
            key={char.id}
            onClick={() => setSelectedChar(char)}
            className="group relative bg-slate-900 border border-slate-800 rounded-lg hover:border-red-900 transition-all text-left overflow-hidden flex flex-col"
          >
            <div className="h-56 overflow-hidden bg-slate-800 grayscale group-hover:grayscale-0 transition-all duration-700">
               <img 
                 src={char.image} 
                 alt={char.name} 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                 onError={(e) => { e.target.src = "https://via.placeholder.com/300x400?text=Imagem+Nao+Encontrada"; }}
               />
            </div>
            
            <div className="p-4 border-t border-slate-800">
                <div className="text-red-700 mb-1">{char.icon}</div>
                <h3 className="font-bold text-lg leading-tight group-hover:text-red-500 transition-colors">{char.name}</h3>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest">{char.role}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Modal Detalhado */}
      {selectedChar && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-slate-900 border border-red-900 max-w-4xl w-full my-auto rounded-lg shadow-2xl flex flex-col md:flex-row relative animate-in fade-in zoom-in duration-300">
            
            <button onClick={() => setSelectedChar(null)} className="absolute top-4 right-4 text-slate-500 hover:text-white z-10 bg-black/50 rounded-full p-1">
              <X size={28} />
            </button>

            <div className="md:w-2/5 h-[400px] md:h-auto">
                <img src={selectedChar.image} alt={selectedChar.name} className="w-full h-full object-cover" />
            </div>

            <div className="p-8 md:w-3/5 flex flex-col gap-5">
              <div>
                <span className="text-red-600 text-xs font-bold uppercase tracking-[0.2em]">{selectedChar.role}</span>
                <h2 className="text-4xl font-bold text-white mb-2">{selectedChar.name}</h2>
                <div className="h-1 w-20 bg-red-900"></div>
              </div>

              <div className="grid gap-4 text-sm">
                <p className="text-slate-300 leading-relaxed italic">"{selectedChar.description}"</p>
                
                <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-4">
                  <div>
                    <h4 className="text-red-800 font-bold uppercase text-[10px]">Crença</h4>
                    <p className="text-slate-400">{selectedChar.belief}</p>
                  </div>
                  <div>
                    <h4 className="text-red-800 font-bold uppercase text-[10px]">Pertence</h4>
                    <p className="text-slate-400">{selectedChar.item}</p>
                  </div>
                </div>

                <div className="bg-red-950/10 border border-red-900/30 p-3 rounded">
                  <h4 className="text-red-500 font-bold uppercase text-[10px] mb-1">Fobias e Manias</h4>
                  <p className="text-slate-300 italic text-xs">{selectedChar.phobia}</p>
                </div>
              </div>

              <button 
                className="mt-4 bg-red-900 hover:bg-red-700 text-white font-bold py-3 rounded uppercase tracking-tighter transition-all"
                onClick={() => { alert(`Ficha de ${selectedChar.name} preparada para a sessão!`); setSelectedChar(null); }}
              >
                Confirmar Investigador
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}