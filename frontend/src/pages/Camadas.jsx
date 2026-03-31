import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Keyboard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { wallLayers, stepByStepGuides } from '../data/mock';
import ImageUploader from '../components/ImageUploader';
import { ShortcutBadge } from '../components/ShortcutCard';

const Camadas = () => {
  const guide = stepByStepGuides[1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-revit-orange rounded-full mb-6">
            <span className="text-sm font-semibold text-white">Módulo 04</span>
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-6">
            Camadas da Parede / Wall Layers
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Entenda a estrutura completa das camadas: chapisco, reboco, pintura e revestimentos.
          </p>
        </div>

        {/* Visual Layer Representation */}
        <Card className="mb-12 border-0 shadow-xl overflow-hidden">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
              Visualização das Camadas
            </h2>
            <div className="flex flex-col gap-2">
              {wallLayers.slice(0, 5).map((layer, index) => (
                <div
                  key={layer.id}
                  className="flex items-center gap-4 transition-all duration-300 hover:scale-105"
                  style={{
                    height: `${parseInt(layer.thickness) > 50 ? 120 : parseInt(layer.thickness) * 2}px`,
                    minHeight: '60px'
                  }}
                >
                  <div
                    className="rounded-lg shadow-md flex-grow flex items-center px-6 border-2 border-slate-200"
                    style={{ backgroundColor: layer.color }}
                  >
                    <div className="flex justify-between items-center w-full">
                      <div>
                        <h3 className="font-bold text-lg" style={{ color: index === 3 ? '#000' : '#fff' }}>
                          {layer.layer}
                        </h3>
                        <p className="text-sm" style={{ color: index === 3 ? '#333' : '#f0f0f0' }}>
                          {layer.material}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-xl" style={{ color: index === 3 ? '#000' : '#fff' }}>
                          {layer.thickness}
                        </p>
                        <p className="text-sm" style={{ color: index === 3 ? '#333' : '#f0f0f0' }}>
                          {layer.function}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Step by Step Guide for Editing Layers */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-8">
            {guide.title} / How to Edit Wall Layers
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {guide.steps.map((step) => (
              <Card key={step.number} className="border-0 shadow-lg overflow-hidden">
                <div className="h-48 relative">
                  <ImageUploader
                    currentImage={step.image}
                    label={step.title}
                    id={`layer-step-${step.number}`}
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-revit-blue to-revit-blue-dark flex items-center justify-center">
                      <span className="text-white font-bold">{step.number}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">{step.title}</h3>
                  </div>
                  <p className="text-slate-600">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Shortcuts for Layers */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <Keyboard className="w-8 h-8 text-revit-blue" />
              <h2 className="text-3xl font-bold text-slate-800">
                Atalhos para Edição / Editing Shortcuts
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <ShortcutBadge 
                shortcut="Alt + E" 
                bilingual={{ pt: "Editar Tipo", en: "Edit Type" }}
              />
              <ShortcutBadge 
                shortcut="PP" 
                bilingual={{ pt: "Abrir Propriedades", en: "Open Properties" }}
              />
              <ShortcutBadge 
                shortcut="Ctrl + Z" 
                bilingual={{ pt: "Desfazer", en: "Undo" }}
              />
              <ShortcutBadge 
                shortcut="Ctrl + Y" 
                bilingual={{ pt: "Refazer", en: "Redo" }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Edit Structure Dialog */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Edit Structure - Editor de Estrutura
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              O diálogo Edit Structure é onde você tem controle total sobre as camadas da parede. 
              Aqui você pode adicionar, remover, reordenar e configurar cada camada individualmente.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-800">Campos Disponíveis / Available Fields</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-bold text-slate-800 mb-1">Function / Função</h4>
                    <p className="text-sm text-slate-600">Estrutural, Acabamento, Isolamento térmico, Membrana</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-bold text-slate-800 mb-1">Material / Material</h4>
                    <p className="text-sm text-slate-600">Selecione da biblioteca ou crie novo</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-bold text-slate-800 mb-1">Thickness / Espessura</h4>
                    <p className="text-sm text-slate-600">Espessura em milímetros</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-800">Operações / Operations</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white rounded-lg">
                    <h4 className="font-bold mb-1">Insert / Inserir</h4>
                    <p className="text-sm">Adicionar nova camada / Add new layer</p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white rounded-lg">
                    <h4 className="font-bold mb-1">Delete / Excluir</h4>
                    <p className="text-sm">Remover camada / Remove layer</p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white rounded-lg">
                    <h4 className="font-bold mb-1">Up / Down</h4>
                    <p className="text-sm">Mover camada / Move layer</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Complete Layer Table */}
        <Card className="mb-12 border-0 shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white p-6">
            <h2 className="text-3xl font-bold text-center">
              Tabela Completa de Camadas
            </h2>
          </div>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">Camada</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">Espessura</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">Material</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">Função</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">Cor</th>
                  </tr>
                </thead>
                <tbody>
                  {wallLayers.map((layer, index) => (
                    <tr key={layer.id} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="px-6 py-4 font-semibold text-slate-800">{layer.layer}</td>
                      <td className="px-6 py-4 text-slate-600">{layer.thickness}</td>
                      <td className="px-6 py-4 text-slate-600">{layer.material}</td>
                      <td className="px-6 py-4 text-slate-600">{layer.function}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-12 h-8 rounded border-2 border-slate-200 shadow-sm"
                            style={{ backgroundColor: layer.color }}
                          />
                          <span className="text-sm text-slate-500">{layer.color}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Link to="/configuracoes">
            <Button variant="outline" size="lg">
              <ArrowLeft className="mr-2 w-5 h-5" />
              Anterior
            </Button>
          </Link>
          <Link to="/tipos">
            <Button size="lg" className="bg-revit-blue hover:bg-revit-blue-dark text-white">
              Próximo: Tipos de Parede
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Camadas;
