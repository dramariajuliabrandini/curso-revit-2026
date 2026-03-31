import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Crosshair, Grid3x3, Layers as LayersIcon, Keyboard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import ImageUploader from '../components/ImageUploader';
import { ShortcutBadge } from '../components/ShortcutCard';

const Posicionamento = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-revit-orange rounded-full mb-6">
            <span className="text-sm font-semibold text-white">Módulo 06</span>
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-6">
            Posicionamento de Paredes / Wall Positioning
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Aprenda a posicionar paredes em eixos e configurar elevações com precisão.
          </p>
        </div>

        {/* Hero Image */}
        <Card className="mb-12 overflow-hidden border-0 shadow-xl relative">
          <ImageUploader
            currentImage="https://images.unsplash.com/photo-1742415106160-594d07f6cc23"
            label="Architectural Blueprint"
            id="blueprint-image"
          />
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg">
            <p className="text-sm text-slate-700"><strong>Dica:</strong> Substitua por seu print real</p>
          </div>
        </Card>

        {/* Shortcuts for Positioning */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Keyboard className="w-6 h-6 text-revit-blue" />
              <h3 className="text-2xl font-bold text-slate-800">
                Atalhos de Posicionamento / Positioning Shortcuts
              </h3>
            </div>
            <div className="grid md:grid-cols-3 gap-3">
              <ShortcutBadge 
                shortcut="AL" 
                bilingual={{ pt: "Alinhar", en: "Align" }}
              />
              <ShortcutBadge 
                shortcut="MV" 
                bilingual={{ pt: "Mover", en: "Move" }}
              />
              <ShortcutBadge 
                shortcut="Tab" 
                bilingual={{ pt: "Alternar Reference", en: "Switch Reference" }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Grid and Axes */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-revit-blue flex items-center justify-center">
                <Grid3x3 className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-800">
                Trabalhando com Eixos e Grids / Working with Grids
              </h2>
            </div>
            
            <p className="text-slate-600 mb-8 leading-relaxed">
              Os grids (eixos) são elementos fundamentais para o posicionamento preciso de paredes. 
              Eles servem como referência visual e estrutural para todo o projeto.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Como Criar Grids</h3>
                <ol className="space-y-3 text-slate-700">
                  <li className="flex gap-3">
                    <span className="font-bold text-revit-blue">1.</span>
                    <span>Acesse Architecture &gt; Datum &gt; Grid</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-revit-blue">2.</span>
                    <span>Desenhe linhas de grid horizontais e verticais</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-revit-blue">3.</span>
                    <span>Nomeie os grids (A, B, C... / 1, 2, 3...)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-revit-blue">4.</span>
                    <span>Use como referência para posicionar paredes</span>
                  </li>
                </ol>
              </div>

              <div className="p-6 bg-gradient-to-br from-revit-blue to-revit-blue-dark text-white rounded-xl">
                <h3 className="text-xl font-bold mb-4">Alinhar Parede ao Eixo</h3>
                <ol className="space-y-3">
                  <li className="flex gap-3">
                    <span className="font-bold">1.</span>
                    <span>Selecione a ferramenta Align (AL)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold">2.</span>
                    <span>Clique no grid de referência</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold">3.</span>
                    <span>Clique na linha de referência da parede</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold">4.</span>
                    <span>Marque "Lock" para travar o alinhamento</span>
                  </li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location Line */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-revit-orange flex items-center justify-center">
                <Crosshair className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-800">
                Location Line - Linha de Localização
              </h2>
            </div>

            <p className="text-slate-600 mb-8 leading-relaxed">
              A Location Line define qual linha da parede será usada como referência durante o desenho e alinhamento. 
              Essa configuração é crucial para posicionamento preciso.
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-6 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-revit-blue transition-all">
                <h3 className="font-bold text-slate-800 mb-2">Wall Centerline</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Usa o centro da parede como referência
                </p>
                <div className="text-xs text-slate-500">Ideal para: Paredes centralizadas em eixos</div>
              </div>

              <div className="p-6 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-revit-blue transition-all">
                <h3 className="font-bold text-slate-800 mb-2">Finish Face: Exterior</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Usa a face externa acabada
                </p>
                <div className="text-xs text-slate-500">Ideal para: Fachadas e limites externos</div>
              </div>

              <div className="p-6 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-revit-blue transition-all">
                <h3 className="font-bold text-slate-800 mb-2">Finish Face: Interior</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Usa a face interna acabada
                </p>
                <div className="text-xs text-slate-500">Ideal para: Divisórias internas</div>
              </div>

              <div className="p-6 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-revit-blue transition-all">
                <h3 className="font-bold text-slate-800 mb-2">Core Centerline</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Centro do núcleo estrutural
                </p>
                <div className="text-xs text-slate-500">Ideal para: Análise estrutural</div>
              </div>

              <div className="p-6 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-revit-blue transition-all">
                <h3 className="font-bold text-slate-800 mb-2">Core Face: Exterior</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Face externa do núcleo
                </p>
                <div className="text-xs text-slate-500">Ideal para: Cálculos térmicos</div>
              </div>

              <div className="p-6 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-revit-blue transition-all">
                <h3 className="font-bold text-slate-800 mb-2">Core Face: Interior</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Face interna do núcleo
                </p>
                <div className="text-xs text-slate-500">Ideal para: Área útil interna</div>
              </div>
            </div>

            <div className="mt-6 p-6 bg-amber-50 border-l-4 border-l-revit-orange rounded-lg">
              <h4 className="font-bold text-slate-800 mb-2">💡 Dica Profissional</h4>
              <p className="text-slate-700">
                Durante o desenho, pressione <strong>Tab</strong> para alternar entre as diferentes 
                Location Lines sem precisar modificar as propriedades!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Elevations and Constraints */}
        <Card className="mb-12 border-0 shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white p-8">
            <div className="flex items-center gap-3 mb-4">
              <LayersIcon className="w-10 h-10" />
              <h2 className="text-3xl font-bold">
                Configuração de Elevações
              </h2>
            </div>
            <p className="text-slate-100">
              Configure a altura, níveis e offsets das paredes com precisão
            </p>
          </div>
          
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Constraints Principais</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-bold text-slate-800 mb-2">Base Constraint</h4>
                    <p className="text-sm text-slate-600 mb-2">
                      Define o nível onde a parede inicia
                    </p>
                    <code className="text-xs bg-slate-200 px-2 py-1 rounded">Exemplo: Level 1</code>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-bold text-slate-800 mb-2">Base Offset</h4>
                    <p className="text-sm text-slate-600 mb-2">
                      Deslocamento a partir do nível base (em milímetros)
                    </p>
                    <code className="text-xs bg-slate-200 px-2 py-1 rounded">Exemplo: 1000 (para mureta)</code>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-bold text-slate-800 mb-2">Top Constraint</h4>
                    <p className="text-sm text-slate-600 mb-2">
                      Define onde a parede termina
                    </p>
                    <code className="text-xs bg-slate-200 px-2 py-1 rounded">Exemplo: Level 2 / Up to level: Teto</code>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-bold text-slate-800 mb-2">Top Offset</h4>
                    <p className="text-sm text-slate-600 mb-2">
                      Ajuste fino da altura superior
                    </p>
                    <code className="text-xs bg-slate-200 px-2 py-1 rounded">Exemplo: -100 (parede não toca o teto)</code>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Casos de Uso</h3>
                <div className="space-y-4">
                  <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
                    <h4 className="font-bold text-slate-800 mb-2">🏢 Parede Padrão</h4>
                    <ul className="text-sm text-slate-700 space-y-1">
                      <li>Base: Level 1, Offset: 0</li>
                      <li>Top: Level 2, Offset: 0</li>
                      <li>Conectada entre pisos</li>
                    </ul>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
                    <h4 className="font-bold text-slate-800 mb-2">🧱 Mureta/Parapeito</h4>
                    <ul className="text-sm text-slate-700 space-y-1">
                      <li>Base: Level 1, Offset: 1000mm</li>
                      <li>Top: Unconnected, Height: 1000mm</li>
                      <li>Elevada do piso</li>
                    </ul>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
                    <h4 className="font-bold text-slate-800 mb-2">🏠 Parede até Telhado</h4>
                    <ul className="text-sm text-slate-700 space-y-1">
                      <li>Base: Level 1, Offset: 0</li>
                      <li>Top: Up to level: Roof</li>
                      <li>Acompanha inclinação</li>
                    </ul>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border-2 border-orange-200">
                    <h4 className="font-bold text-slate-800 mb-2">🔧 Forro/Shaft</h4>
                    <ul className="text-sm text-slate-700 space-y-1">
                      <li>Base: Level 2, Offset: -500mm</li>
                      <li>Top: Level 2, Offset: 0</li>
                      <li>Suspensa do teto</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attach/Detach */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Attach e Detach - Ancorar Paredes / Attach & Detach Walls
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Use os comandos Attach e Detach para conectar ou desconectar paredes de pisos, 
              telhados e outros elementos.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-revit-blue to-revit-blue-dark text-white rounded-xl">
                <h3 className="text-xl font-bold mb-4">Attach Top/Base</h3>
                <p className="mb-4 text-sm">
                  <span className="font-semibold">PT:</span> Ancora o topo ou base da parede a um elemento<br/>
                  <span className="font-semibold">EN:</span> Attaches wall top/base to an element
                </p>
                <ol className="space-y-2 text-sm">
                  <li>1. Selecione a parede / Select wall</li>
                  <li>2. Modify | Walls &gt; Attach Top/Base</li>
                  <li>3. Clique no elemento / Click target element</li>
                  <li>4. Parede se ajusta / Wall adjusts automatically</li>
                </ol>
              </div>

              <div className="p-6 bg-gradient-to-br from-revit-orange to-orange-600 text-white rounded-xl">
                <h3 className="text-xl font-bold mb-4">Detach Top/Base</h3>
                <p className="mb-4 text-sm">
                  <span className="font-semibold">PT:</span> Remove a ancoragem da parede<br/>
                  <span className="font-semibold">EN:</span> Removes wall attachment
                </p>
                <ol className="space-y-2 text-sm">
                  <li>1. Selecione a parede ancorada / Select attached wall</li>
                  <li>2. Modify | Walls &gt; Detach Top/Base</li>
                  <li>3. Parede volta ao estado original / Wall returns to original state</li>
                  <li>4. Ajuste se necessário / Adjust if needed</li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Link to="/tipos">
            <Button variant="outline" size="lg">
              <ArrowLeft className="mr-2 w-5 h-5" />
              Anterior
            </Button>
          </Link>
          <Link to="/visualizacoes">
            <Button size="lg" className="bg-revit-blue hover:bg-revit-blue-dark text-white">
              Próximo: Visualizações
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Posicionamento;
