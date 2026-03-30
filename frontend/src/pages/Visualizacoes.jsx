import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Eye, Box, Layers as LayersIcon, Grid2x2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { visualizationModes } from '../data/mock';

const Visualizacoes = () => {
  const icons = [Grid2x2, Box, LayersIcon, Eye];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-revit-orange rounded-full mb-6">
            <span className="text-sm font-semibold text-white">Módulo 07</span>
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-6">
            Visualizações no Revit
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Aprenda a visualizar paredes em planta baixa, 3D, elevações e cortes.
          </p>
        </div>

        {/* Hero Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="overflow-hidden border-0 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc"
              alt="Visualization"
              className="w-full h-64 object-cover"
            />
          </Card>
          <Card className="overflow-hidden border-0 shadow-xl">
            <img
              src="https://images.pexels.com/photos/13727724/pexels-photo-13727724.png"
              alt="3D View"
              className="w-full h-64 object-cover"
            />
          </Card>
        </div>

        {/* Visualization Modes */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            Modos de Visualização
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {visualizationModes.map((mode, index) => {
              const Icon = icons[index];
              return (
                <Card key={mode.id} className="border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all">
                  <div className="bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-bold">{mode.mode}</h3>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-slate-600 mb-4">{mode.description}</p>
                    <div className="mb-4 p-3 bg-slate-50 rounded-lg">
                      <span className="text-sm text-slate-600">Atalho: </span>
                      <code className="text-revit-blue font-bold">{mode.shortcut}</code>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 mb-2">Visualiza:</h4>
                      <ul className="space-y-1">
                        {mode.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                            <span className="w-2 h-2 rounded-full bg-revit-orange" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* View Control */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              View Control Bar - Controles de Visualização
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              A barra de controle de visualização (canto inferior esquerdo) oferece opções 
              para personalizar como você vê as paredes e outros elementos.
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-5 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-3">Scale</h3>
                <p className="text-sm text-slate-600 mb-2">
                  Ajusta a escala da vista atual
                </p>
                <div className="text-xs text-slate-500">
                  1:50, 1:100, 1:200, etc.
                </div>
              </div>

              <div className="p-5 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-3">Detail Level</h3>
                <p className="text-sm text-slate-600 mb-2">
                  Nível de detalhe dos elementos
                </p>
                <div className="text-xs text-slate-500">
                  Coarse / Medium / Fine
                </div>
              </div>

              <div className="p-5 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-3">Visual Style</h3>
                <p className="text-sm text-slate-600 mb-2">
                  Estilo de renderização
                </p>
                <div className="text-xs text-slate-500">
                  Wireframe / Hidden Line / Shaded
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detail Levels Comparison */}
        <Card className="mb-12 border-0 shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white p-6">
            <h2 className="text-3xl font-bold text-center">
              Níveis de Detalhe
            </h2>
          </div>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📐</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">Coarse</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Vista simplificada, apenas informações básicas
                </p>
                <ul className="text-xs text-slate-600 space-y-1 text-left">
                  <li>• Contorno da parede</li>
                  <li>• Sem detalhes de camadas</li>
                  <li>• Ideal para plantas gerais</li>
                </ul>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📏</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">Medium</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Nível intermediário com informações principais
                </p>
                <ul className="text-xs text-slate-600 space-y-1 text-left">
                  <li>• Mostra camadas principais</li>
                  <li>• Materiais visíveis</li>
                  <li>• Ideal para plantas executivas</li>
                </ul>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🔬</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">Fine</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Máximo detalhe, todas as camadas visíveis
                </p>
                <ul className="text-xs text-slate-600 space-y-1 text-left">
                  <li>• Todas as camadas detalhadas</li>
                  <li>• Texturas e hachuras</li>
                  <li>• Ideal para detalhamentos</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Visibility Graphics */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Visibility/Graphics Override (VG ou VV)
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Controle fino sobre o que é exibido em cada vista. Use o atalho <code className="px-2 py-1 bg-slate-100 rounded text-revit-blue font-bold">VG</code> ou <code className="px-2 py-1 bg-slate-100 rounded text-revit-blue font-bold">VV</code> 
              para abrir o diálogo de Visibility/Graphics.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Controles por Categoria</h3>
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-revit-blue font-bold">✓</span>
                    <span><strong>Visibility:</strong> Ligar/desligar categoria completa</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-revit-blue font-bold">✓</span>
                    <span><strong>Halftone:</strong> Mostrar elemento em meio-tom</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-revit-blue font-bold">✓</span>
                    <span><strong>Projection/Cut:</strong> Estilos de linha diferentes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-revit-blue font-bold">✓</span>
                    <span><strong>Transparency:</strong> Ajustar transparência</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 bg-gradient-to-br from-revit-orange to-orange-600 text-white rounded-xl">
                <h3 className="text-xl font-bold mb-4">Filtros de Vista</h3>
                <p className="text-sm mb-4">
                  Crie filtros personalizados para destacar ou ocultar paredes 
                  baseado em critérios específicos:
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Por função (externa, interna)</li>
                  <li>• Por material</li>
                  <li>• Por espessura</li>
                  <li>• Por nível/altura</li>
                  <li>• Por parâmetros customizados</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Tips */}
        <Card className="mb-12 border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50 border-l-4 border-l-revit-orange">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              ⚡ Atalhos de Navegação Rápida
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                <span className="text-slate-700">Zoom Extents:</span>
                <code className="px-3 py-1 bg-slate-100 rounded text-revit-blue font-bold">ZE ou ZA</code>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                <span className="text-slate-700">Zoom Window:</span>
                <code className="px-3 py-1 bg-slate-100 rounded text-revit-blue font-bold">ZR</code>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                <span className="text-slate-700">Pan:</span>
                <code className="px-3 py-1 bg-slate-100 rounded text-revit-blue font-bold">Shift + Roda</code>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                <span className="text-slate-700">Orbit (3D):</span>
                <code className="px-3 py-1 bg-slate-100 rounded text-revit-blue font-bold">Shift + Roda</code>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                <span className="text-slate-700">Thin Lines:</span>
                <code className="px-3 py-1 bg-slate-100 rounded text-revit-blue font-bold">TL</code>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                <span className="text-slate-700">Hide Element:</span>
                <code className="px-3 py-1 bg-slate-100 rounded text-revit-blue font-bold">HH</code>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Link to="/posicionamento">
            <Button variant="outline" size="lg">
              <ArrowLeft className="mr-2 w-5 h-5" />
              Anterior
            </Button>
          </Link>
          <Link to="/especificacoes">
            <Button size="lg" className="bg-revit-blue hover:bg-revit-blue-dark text-white">
              Próximo: Especificações Técnicas
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Visualizacoes;
