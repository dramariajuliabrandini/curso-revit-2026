import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Keyboard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { configurations } from '../data/mock';
import { ShortcutBadge } from '../components/ShortcutCard';

const Configuracoes = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-revit-orange rounded-full mb-6">
            <span className="text-sm font-semibold text-white">Módulo 03</span>
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-6">
            Configurações de Parede / Wall Settings
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Domine todos os parâmetros, propriedades e configurações avançadas de paredes no Revit 2026.
          </p>
        </div>

        {/* Hero Image */}
        <Card className="mb-12 overflow-hidden border-0 shadow-xl">
          <img
            src="https://images.pexels.com/photos/3913017/pexels-photo-3913017.jpeg"
            alt="Revit Configuration"
            className="w-full h-80 object-cover"
          />
        </Card>

        {/* Configuration Sections */}
        {configurations.map((config, index) => (
          <Card key={config.id} className="mb-8 border-0 shadow-lg overflow-hidden">
            <CardContent className="p-0">
              <div className={`p-6 ${index % 2 === 0 ? 'bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white' : 'bg-white'}`}>
                <h2 className={`text-3xl font-bold mb-2 ${index % 2 === 0 ? 'text-white' : 'text-slate-800'}`}>
                  {config.title}
                </h2>
              </div>
              <div className="p-8">
                <div className="space-y-4">
                  {config.items.map((item, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-revit-orange flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">{idx + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 mb-1">{item.name}</h3>
                        <p className="text-slate-600 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Edit Type Dialog */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Como Acessar Edit Type
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Passo a Passo</h3>
                <ol className="space-y-4">
                  <li className="flex gap-3">
                    <span className="w-8 h-8 rounded-full bg-revit-blue text-white flex items-center justify-center flex-shrink-0 font-bold">1</span>
                    <div>
                      <p className="font-semibold text-slate-800">Selecione uma parede</p>
                      <p className="text-sm text-slate-600">Clique em qualquer parede existente no projeto</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-8 h-8 rounded-full bg-revit-blue text-white flex items-center justify-center flex-shrink-0 font-bold">2</span>
                    <div>
                      <p className="font-semibold text-slate-800">Abra Properties</p>
                      <p className="text-sm text-slate-600">O painel Properties aparecerá automaticamente</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-8 h-8 rounded-full bg-revit-blue text-white flex items-center justify-center flex-shrink-0 font-bold">3</span>
                    <div>
                      <p className="font-semibold text-slate-800">Clique em Edit Type</p>
                      <p className="text-sm text-slate-600">Botão localizado no topo do painel Properties</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-8 h-8 rounded-full bg-revit-blue text-white flex items-center justify-center flex-shrink-0 font-bold">4</span>
                    <div>
                      <p className="font-semibold text-slate-800">Acesse as configurações</p>
                      <p className="text-sm text-slate-600">Agora você pode editar todas as propriedades do tipo</p>
                    </div>
                  </li>
                </ol>
              </div>
              <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-white shadow-lg flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">⚙️</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">Atalho Rápido</h4>
                  <p className="text-slate-600">Selecione a parede e pressione</p>
                  <div className="mt-4 inline-block px-6 py-3 bg-revit-blue text-white rounded-lg font-bold text-lg">
                    Alt + Enter
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tips Card */}
        <Card className="mb-12 border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50 border-l-4 border-l-revit-orange">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              💡 Dicas Profissionais / Professional Tips
            </h3>
            <ul className="space-y-3 text-slate-700">
              <li className="flex gap-3">
                <span className="text-revit-orange font-bold">•</span>
                <span>Use <strong>Duplicate</strong> para criar novos tipos baseados em existentes</span>
              </li>
              <li className="flex gap-3">
                <span className="text-revit-orange font-bold">•</span>
                <span>Sempre nomeie seus tipos de forma descritiva (ex: "Parede Externa 25cm - Cerâmica")</span>
              </li>
              <li className="flex gap-3">
                <span className="text-revit-orange font-bold">•</span>
                <span><strong>Location Line</strong> define qual linha da parede será usada como referência ao desenhar</span>
              </li>
              <li className="flex gap-3">
                <span className="text-revit-orange font-bold">•</span>
                <span>Propriedades de Instância afetam apenas a parede selecionada, Propriedades de Tipo afetam todas as paredes daquele tipo</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Shortcuts Section */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <Keyboard className="w-8 h-8 text-revit-blue" />
              <h2 className="text-3xl font-bold text-slate-800">
                Atalhos de Configuração / Configuration Shortcuts
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <ShortcutBadge 
                shortcut="Alt + E" 
                bilingual={{ pt: "Editar Tipo", en: "Edit Type" }}
              />
              <ShortcutBadge 
                shortcut="PP" 
                bilingual={{ pt: "Propriedades", en: "Properties" }}
              />
              <ShortcutBadge 
                shortcut="EJ" 
                bilingual={{ pt: "Editar Junção", en: "Edit Join" }}
              />
              <ShortcutBadge 
                shortcut="EP" 
                bilingual={{ pt: "Editar Perfil", en: "Edit Profile" }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Link to="/selecao-familia">
            <Button variant="outline" size="lg">
              <ArrowLeft className="mr-2 w-5 h-5" />
              Anterior
            </Button>
          </Link>
          <Link to="/camadas">
            <Button size="lg" className="bg-revit-blue hover:bg-revit-blue-dark text-white">
              Próximo: Camadas da Parede
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Configuracoes;
