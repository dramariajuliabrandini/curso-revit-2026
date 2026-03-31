import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CheckCircle2, Keyboard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { wallTypes } from '../data/mock';
import ImageUploader from '../components/ImageUploader';
import { ShortcutBadge } from '../components/ShortcutCard';

const Tipos = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-revit-orange rounded-full mb-6">
            <span className="text-sm font-semibold text-white">Módulo 05</span>
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-6">
            Tipos de Parede / Wall Types
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Aprenda a criar paredes curvas, retas, inclinadas e elevadas no Revit 2026.
          </p>
        </div>

        {/* Wall Types Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {wallTypes.map((wallType, index) => (
            <Card key={wallType.id} className="border-0 shadow-lg overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <ImageUploader
                  currentImage={wallType.image}
                  label={wallType.type}
                  id={`wall-type-${wallType.id}`}
                />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-revit-orange flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{index + 1}</span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-3">{wallType.type}</h3>
                <p className="text-slate-600 mb-6">{wallType.description}</p>
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-800 flex items-center gap-2">
                    <span className="text-revit-blue">⚡</span>
                    Passo a Passo:
                  </h4>
                  {wallType.steps.map((step, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <CheckCircle2 className="w-5 h-5 text-revit-blue mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Comparison Table */}
        <Card className="mb-12 border-0 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white p-6">
            <h2 className="text-3xl font-bold text-center">
              Comparativo de Tipos de Parede
            </h2>
          </div>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">Tipo</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">Complexidade</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">Uso Comum</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-700">Método</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white border-b border-slate-200">
                    <td className="px-6 py-4 font-semibold text-slate-800">Parede Reta</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                        Básico
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">Divisórias internas, fachadas lineares</td>
                    <td className="px-6 py-4 text-slate-600">Dois pontos (início e fim)</td>
                  </tr>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <td className="px-6 py-4 font-semibold text-slate-800">Parede Curva</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                        Intermediário
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">Fachadas curvas, design arquitetônico</td>
                    <td className="px-6 py-4 text-slate-600">Start-End-Radius Arc</td>
                  </tr>
                  <tr className="bg-white border-b border-slate-200">
                    <td className="px-6 py-4 font-semibold text-slate-800">Parede Inclinada</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                        Avançado
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">Arquitetura contemporânea, taludes</td>
                    <td className="px-6 py-4 text-slate-600">Cross-Section adjustment</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-slate-800">Parede Elevada</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        Intermediário
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">Parapeitos, muros suspensos</td>
                    <td className="px-6 py-4 text-slate-600">Base Offset adjustment</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Advanced Tips */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Técnicas Avançadas / Advanced Techniques
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-revit-blue to-revit-blue-dark text-white rounded-xl">
                <h3 className="text-xl font-bold mb-4">🎯 Paredes em Eixos / Walls on Grids</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Use grids como referência visual</li>
                  <li>• Ative Snaps (SN) para precisão</li>
                  <li>• Location Line = Wall Centerline para alinhar ao eixo</li>
                  <li>• Use o comando Align (AL) para ajustes finos</li>
                </ul>
              </div>
              
              <div className="p-6 bg-gradient-to-br from-revit-orange to-orange-600 text-white rounded-xl">
                <h3 className="text-xl font-bold mb-4">🔧 Modificações Rápidas / Quick Modifications</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Split Element (SL) para dividir paredes</li>
                  <li>• Trim/Extend (TR) para ajustar comprimento</li>
                  <li>• Mirror (MI) para espelhar</li>
                  <li>• Array (AR) para criar múltiplas cópias</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Shortcuts for Wall Types */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <Keyboard className="w-8 h-8 text-revit-blue" />
              <h2 className="text-3xl font-bold text-slate-800">
                Atalhos para Tipos de Parede / Shortcuts for Wall Types
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <ShortcutBadge 
                shortcut="WA" 
                bilingual={{ pt: "Criar Parede", en: "Create Wall" }}
              />
              <ShortcutBadge 
                shortcut="TR" 
                bilingual={{ pt: "Aparar/Estender", en: "Trim/Extend" }}
              />
              <ShortcutBadge 
                shortcut="SL" 
                bilingual={{ pt: "Dividir Elemento", en: "Split Element" }}
              />
              <ShortcutBadge 
                shortcut="AL" 
                bilingual={{ pt: "Alinhar", en: "Align" }}
              />
              <ShortcutBadge 
                shortcut="MI" 
                bilingual={{ pt: "Espelhar", en: "Mirror" }}
              />
              <ShortcutBadge 
                shortcut="AR" 
                bilingual={{ pt: "Matriz", en: "Array" }}
              />
              <ShortcutBadge 
                shortcut="EP" 
                bilingual={{ pt: "Editar Perfil", en: "Edit Profile" }}
              />
              <ShortcutBadge 
                shortcut="Alt + E" 
                bilingual={{ pt: "Editar Tipo", en: "Edit Type" }}
              />
            </div>
            <div className="mt-6 p-4 bg-amber-50 rounded-lg border-l-4 border-revit-orange">
              <p className="text-sm text-slate-700">
                <strong>💡 Dica Profissional:</strong> Para criar paredes curvas rapidamente, após iniciar o comando WA, 
                procure por "Start-End-Radius Arc" na barra de opções (ou pressione R).
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Original Advanced Tips Section - keeping the table */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Referência Rápida / Quick Reference
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-revit-blue to-revit-blue-dark text-white rounded-xl">
                <h3 className="text-xl font-bold mb-4">🎯 Paredes em Eixos</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Use grids como referência visual</li>
                  <li>• Ative Snaps (SN) para precisão</li>
                  <li>• Location Line = Wall Centerline para alinhar ao eixo</li>
                  <li>• Use o comando Align para ajustes finos</li>
                </ul>
              </div>
              
              <div className="p-6 bg-gradient-to-br from-revit-orange to-orange-600 text-white rounded-xl">
                <h3 className="text-xl font-bold mb-4">🔧 Modificações Rápidas</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Split Element (SL) para dividir paredes</li>
                  <li>• Trim/Extend (TR) para ajustar comprimento</li>
                  <li>• Mirror (MI) para espelhar</li>
                  <li>• Array (AR) para criar múltiplas cópias</li>
                </ul>
              </div>
              
              <div className="p-6 bg-slate-100 rounded-xl">
                <h3 className="text-xl font-bold mb-4 text-slate-800">⚡ Atalhos Importantes / Key Shortcuts</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700">Criar Parede:</span>
                    <code className="px-3 py-1 bg-white rounded text-revit-blue font-bold">WA</code>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700">Edit Type:</span>
                    <code className="px-3 py-1 bg-white rounded text-revit-blue font-bold">Alt + E</code>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700">Mover:</span>
                    <code className="px-3 py-1 bg-white rounded text-revit-blue font-bold">MV</code>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700">Copiar:</span>
                    <code className="px-3 py-1 bg-white rounded text-revit-blue font-bold">CO</code>
                  </div>
                </div>
              </div>
              
              <div className="p-6 bg-slate-100 rounded-xl">
                <h3 className="text-xl font-bold mb-4 text-slate-800">📐 Precisão Dimensional / Dimensional Accuracy</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li>• Digite valores exatos durante o desenho</li>
                  <li>• Use Tab para alternar entre campos</li>
                  <li>• Dimension (DI) para cotar e verificar</li>
                  <li>• Temporary Dimensions para ajustes rápidos</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Link to="/camadas">
            <Button variant="outline" size="lg">
              <ArrowLeft className="mr-2 w-5 h-5" />
              Anterior
            </Button>
          </Link>
          <Link to="/posicionamento">
            <Button size="lg" className="bg-revit-blue hover:bg-revit-blue-dark text-white">
              Próximo: Posicionamento
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Tipos;
