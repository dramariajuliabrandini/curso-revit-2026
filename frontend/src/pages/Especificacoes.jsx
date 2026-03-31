import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Save, CheckCircle2, Keyboard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { wallLayers, savingFamily, wallShortcuts } from '../data/mock';
import { ShortcutCard } from '../components/ShortcutCard';
import ImageUploader from '../components/ImageUploader';

const Especificacoes = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-revit-orange rounded-full mb-6">
            <span className="text-sm font-semibold text-white">Módulo 08</span>
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-6">
            Especificações Técnicas
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Tabela completa com detalhes técnicos das camadas e como salvar suas configurações.
          </p>
        </div>

        {/* Complete Technical Table */}
        <Card className="mb-12 border-0 shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white p-8">
            <h2 className="text-4xl font-bold text-center mb-2">
              Especificações Técnicas Detalhadas
            </h2>
            <p className="text-center text-slate-100">
              Referência completa para camadas de parede no Revit 2026
            </p>
          </div>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-800 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold">#</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Camada</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Espessura</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Material</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Função</th>
                    <th className="px-6 py-4 text-left text-sm font-bold">Visualização</th>
                  </tr>
                </thead>
                <tbody>
                  {wallLayers.map((layer, index) => (
                    <tr key={layer.id} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="px-6 py-4 font-bold text-slate-500">
                        {String(index + 1).padStart(2, '0')}
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-800 text-lg">
                        {layer.layer}
                      </td>
                      <td className="px-6 py-4 text-slate-700 font-semibold">
                        {layer.thickness}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {layer.material}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {layer.function}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-16 h-10 rounded-lg border-2 border-slate-300 shadow-md"
                            style={{ backgroundColor: layer.color }}
                          />
                          <span className="text-xs text-slate-500 font-mono">
                            {layer.color}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* NBR References */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Referências Normativas - NBR
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-3 text-lg">NBR 15575</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Edificações habitacionais - Desempenho
                </p>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• Parte 4: Sistemas de vedações verticais internas e externas</li>
                  <li>• Define critérios de desempenho térmico</li>
                  <li>• Requisitos de desempenho acústico</li>
                </ul>
              </div>

              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-3 text-lg">NBR 13529</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Revestimento de paredes e tetos de argamassas inorgânicas
                </p>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• Especificações de chapisco e reboco</li>
                  <li>• Espessuras mínimas e máximas</li>
                  <li>• Procedimentos de execução</li>
                </ul>
              </div>

              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-3 text-lg">NBR 13755</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Revestimento de paredes externas e fachadas com placas cerâmicas
                </p>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• Requisitos para revestimentos cerâmicos</li>
                  <li>• Espessura da argamassa colante</li>
                  <li>• Juntas de movimentação</li>
                </ul>
              </div>

              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-3 text-lg">NBR 15220</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Desempenho térmico de edificações
                </p>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• Parte 2: Métodos de cálculo da transmitância térmica</li>
                  <li>• Especificação de isolamento térmico</li>
                  <li>• Zonas bioclimáticas brasileiras</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Saving Family Section */}
        <Card className="mb-12 border-0 shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-revit-orange to-orange-600 text-white p-8">
            <div className="flex items-center gap-4 mb-3">
              <Save className="w-10 h-10" />
              <h2 className="text-4xl font-bold">
                {savingFamily.title}
              </h2>
            </div>
            <p className="text-slate-50">
              {savingFamily.description}
            </p>
          </div>
          <CardContent className="p-8">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Passo a Passo</h3>
              <div className="space-y-6">
                {savingFamily.steps.map((step) => (
                  <div key={step.number} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-revit-blue to-revit-blue-dark flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{step.number}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800 text-lg mb-2">{step.action}</h4>
                      <p className="text-slate-600">{step.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border-l-4 border-l-revit-orange">
              <h4 className="font-bold text-slate-800 mb-4 text-lg">💡 Dicas Importantes</h4>
              <ul className="space-y-2">
                {savingFamily.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-revit-orange mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Export Information */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Extraindo Informações das Paredes
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              O Revit permite extrair informações detalhadas das paredes para documentação e orçamento.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-revit-blue to-revit-blue-dark text-white rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Download className="w-6 h-6" />
                  Schedules (Tabelas)
                </h3>
                <p className="text-sm mb-4">
                  Crie tabelas automáticas com informações das paredes:
                </p>
                <ol className="space-y-2 text-sm">
                  <li>1. View &gt; Create &gt; Schedules &gt; Schedule/Quantities</li>
                  <li>2. Selecione categoria "Walls"</li>
                  <li>3. Adicione campos desejados (Type, Area, Volume, etc.)</li>
                  <li>4. Tabela atualiza automaticamente</li>
                </ol>
              </div>

              <div className="p-6 bg-gradient-to-br from-revit-orange to-orange-600 text-white rounded-xl">
                <h3 className="text-xl font-bold mb-4">Informações Disponíveis</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Área total de paredes por tipo</li>
                  <li>• Volume de materiais</li>
                  <li>• Comprimento total</li>
                  <li>• Quantitativo de camadas</li>
                  <li>• Parâmetros personalizados</li>
                  <li>• Custo estimado (com campos custom)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Course Conclusion */}
        <Card id="shortcuts" className="mb-12 border-0 shadow-2xl overflow-hidden scroll-mt-20">
          <div className="bg-gradient-to-r from-revit-blue to-revit-blue-dark text-white p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
              <Keyboard className="w-12 h-12" />
            </div>
            <h2 className="text-4xl font-bold mb-4">
              Tabela Completa de Atalhos do Revit
            </h2>
            <p className="text-xl text-slate-200 mb-2">
              Ferramentas para Paredes - Português / English
            </p>
            <p className="text-sm text-slate-300">
              Todos os atalhos organizados por categoria para máxima produtividade
            </p>
          </div>
          <CardContent className="p-8 bg-slate-50">
            <div className="grid md:grid-cols-2 gap-6">
              {wallShortcuts.map((category, index) => (
                <ShortcutCard
                  key={index}
                  title={category.category}
                  shortcuts={category.shortcuts}
                  icon={
                    index === 0 ? "🏗️" :
                    index === 1 ? "✏️" :
                    index === 2 ? "⚙️" :
                    index === 3 ? "👁️" :
                    index === 4 ? "🧭" :
                    index === 5 ? "📐" :
                    index === 6 ? "📏" : "🎯"
                  }
                />
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border-l-4 border-l-revit-orange">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                💡 Dicas para Memorizar Atalhos
              </h3>
              <ul className="space-y-2 text-slate-700">
                <li>• <strong>Pratique diariamente:</strong> Use os atalhos em seus projetos para criar memória muscular</li>
                <li>• <strong>Comece pelos mais usados:</strong> WA (Wall), MV (Move), CO (Copy), TR (Trim)</li>
                <li>• <strong>Personalize se necessário:</strong> Keyboard Shortcuts (KS) permite customização</li>
                <li>• <strong>Imprima esta tabela:</strong> Mantenha próxima ao computador durante o aprendizado</li>
              </ul>
            </div>

            <div className="mt-6 text-center">
              <Button size="lg" className="bg-revit-blue hover:bg-revit-blue-dark text-white">
                <Download className="mr-2 w-5 h-5" />
                Baixar Tabela de Atalhos (PDF)
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Course Conclusion */}
        <Card className="mb-12 border-0 shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-revit-orange flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-4xl font-bold mb-4">
              Parabéns! Você Concluiu a Aula 03
            </h2>
            <p className="text-xl text-slate-200 mb-8">
              Agora você domina completamente a ferramenta Paredes no Revit 2026
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full">
                ✓ 8 Módulos Completos
              </div>
              <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full">
                ✓ Técnicas Avançadas
              </div>
              <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full">
                ✓ Referências Técnicas
              </div>
              <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full">
                ✓ Especificações NBR
              </div>
            </div>
          </div>
          <CardContent className="p-8 bg-white">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
              Continue Aprendendo
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <div className="text-4xl mb-3">📚</div>
                <h4 className="font-bold text-slate-800 mb-2">Próxima Aula</h4>
                <p className="text-sm text-slate-600">
                  Aula 04: Portas e Janelas no Revit 2026
                </p>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <div className="text-4xl mb-3">🎯</div>
                <h4 className="font-bold text-slate-800 mb-2">Pratique</h4>
                <p className="text-sm text-slate-600">
                  Aplique os conceitos em um projeto real
                </p>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <div className="text-4xl mb-3">💬</div>
                <h4 className="font-bold text-slate-800 mb-2">Tire Dúvidas</h4>
                <p className="text-sm text-slate-600">
                  Fale com o Professor Leonardo
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Link to="/visualizacoes">
            <Button variant="outline" size="lg">
              <ArrowLeft className="mr-2 w-5 h-5" />
              Anterior
            </Button>
          </Link>
          <Link to="/">
            <Button size="lg" className="bg-revit-orange hover:bg-revit-orange-dark text-white">
              Voltar ao Início
              <CheckCircle2 className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Especificacoes;
