import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Keyboard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { stepByStepGuides } from '../data/mock';
import ImageUploader from '../components/ImageUploader';
import { ShortcutBadge } from '../components/ShortcutCard';

const SelecaoFamilia = () => {
  const guide = stepByStepGuides[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-revit-orange rounded-full mb-6">
            <span className="text-sm font-semibold text-white">Módulo 02</span>
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-6">
            Seleção de Família / Family Selection
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Aprenda a selecionar e configurar famílias de parede na aba Architecture do Revit 2026.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-revit-blue/10 rounded-lg">
            <Keyboard className="w-5 h-5 text-revit-blue" />
            <span className="text-sm font-semibold text-revit-blue">Atalho: WA + Enter</span>
          </div>
        </div>

        {/* Step by Step Guide */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-8">
            {guide.title}
          </h2>
          <div className="space-y-8">
            {guide.steps.map((step) => (
              <Card key={step.number} className="border-0 shadow-lg overflow-hidden">
                <div className="grid md:grid-cols-2">
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-revit-blue to-revit-blue-dark flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{step.number}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-800">{step.title}</h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-lg">
                      {step.description}
                    </p>
                    <div className="mt-4 p-3 bg-amber-50 rounded-lg border-l-4 border-revit-orange">
                      <p className="text-sm text-slate-700">
                        💡 <strong>Dica:</strong> Passe o mouse sobre a imagem para substituir pelo seu print real do Revit!
                      </p>
                    </div>
                  </div>
                  <div className="relative h-64 md:h-auto">
                    <ImageUploader
                      currentImage={step.image}
                      label={step.title}
                      id={`step-${step.number}`}
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Type Selector */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Type Selector - Seletor de Tipo
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              O Type Selector é uma ferramenta essencial que permite escolher entre diferentes 
              tipos de parede pré-configurados. Cada tipo possui características específicas de 
              espessura, materiais e função.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-2">Paredes Internas</h3>
                <p className="text-sm text-slate-600">
                  Generic - 150mm<br/>
                  Generic - 200mm<br/>
                  Partition - 100mm
                </p>
              </div>
              <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-2">Paredes Externas</h3>
                <p className="text-sm text-slate-600">
                  Exterior - 300mm<br/>
                  Exterior - 250mm<br/>
                  Curtain Wall
                </p>
              </div>
              <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-2">Paredes Especiais</h3>
                <p className="text-sm text-slate-600">
                  Foundation - 300mm<br/>
                  Retaining - 400mm<br/>
                  Stacked Wall
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Properties Panel */}
        <Card className="mb-12 border-0 shadow-lg bg-gradient-to-br from-revit-blue to-revit-blue-dark text-white">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold mb-6">
              Properties Panel / Painel de Propriedades
            </h2>
            <p className="mb-6 leading-relaxed">
              Após selecionar a ferramenta Wall, o painel Properties exibe todas as 
              configurações disponíveis para a parede que você está prestes a criar.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <h3 className="font-bold text-lg mb-4">Propriedades Principais</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between">
                    <span>Location Line:</span>
                    <span className="font-semibold">Wall Centerline</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Base Constraint:</span>
                    <span className="font-semibold">Level 1</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Top Constraint:</span>
                    <span className="font-semibold">Level 2</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Base Offset:</span>
                    <span className="font-semibold">0</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <h3 className="font-bold text-lg mb-4">Dicas Importantes</h3>
                <ul className="space-y-2 text-sm">
                  <li>✓ Sempre verifique o nível base antes de criar</li>
                  <li>✓ Location Line define a linha de referência</li>
                  <li>✓ Use Tab para alterar a linha de referência</li>
                  <li>✓ Pressione ESC para cancelar o comando</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Shortcuts Section */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <Keyboard className="w-8 h-8 text-revit-blue" />
              <h2 className="text-3xl font-bold text-slate-800">
                Atalhos Úteis / Useful Shortcuts
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <ShortcutBadge 
                shortcut="WA" 
                bilingual={{ pt: "Criar Parede", en: "Create Wall" }}
              />
              <ShortcutBadge 
                shortcut="PP" 
                bilingual={{ pt: "Propriedades", en: "Properties" }}
              />
              <ShortcutBadge 
                shortcut="Tab" 
                bilingual={{ pt: "Alternar Location Line", en: "Switch Location Line" }}
              />
              <ShortcutBadge 
                shortcut="Esc" 
                bilingual={{ pt: "Cancelar Comando", en: "Cancel Command" }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Link to="/introducao">
            <Button variant="outline" size="lg">
              <ArrowLeft className="mr-2 w-5 h-5" />
              Anterior
            </Button>
          </Link>
          <Link to="/configuracoes">
            <Button size="lg" className="bg-revit-blue hover:bg-revit-blue-dark text-white">
              Próximo: Configurações
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SelecaoFamilia;
