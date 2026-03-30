import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Introducao = () => {
  const features = [
    'Selecionar e configurar famílias de parede',
    'Criar paredes retas, curvas e inclinadas',
    'Configurar camadas estruturais completas',
    'Aplicar materiais e revestimentos',
    'Posicionar paredes em eixos e elevações',
    'Visualizar em diferentes modos (2D e 3D)',
    'Extrair informações técnicas',
    'Salvar configurações personalizadas'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Hero */}
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-revit-orange rounded-full mb-6">
            <span className="text-sm font-semibold text-white">Módulo 01</span>
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-6">
            Introdução à Ferramenta Paredes
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Bem-vindo ao módulo completo sobre a ferramenta Paredes no Revit 2026. 
            Nesta aula, você aprenderá desde conceitos básicos até técnicas avançadas 
            de configuração e parametrização.
          </p>
        </div>

        {/* Image Section */}
        <Card className="mb-12 overflow-hidden border-0 shadow-xl">
          <img
            src="https://images.pexels.com/photos/36444550/pexels-photo-36444550.png"
            alt="Revit 3D Model"
            className="w-full h-96 object-cover"
          />
        </Card>

        {/* Overview */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">
                O que são Paredes no Revit?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                As paredes são elementos fundamentais em qualquer projeto arquitetônico no Revit. 
                Elas representam não apenas divisórias físicas, mas também incorporam informações 
                estruturais, térmicas e acústicas.
              </p>
              <p className="text-slate-600 leading-relaxed">
                No Revit 2026, a ferramenta Wall oferece recursos avançados para modelagem 
                paramétrica, permitindo criar desde paredes simples até estruturas complexas 
                com múltiplas camadas e materiais.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-revit-blue to-revit-blue-dark text-white">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">
                Por que dominar esta ferramenta?
              </h2>
              <p className="leading-relaxed mb-4">
                As paredes representam aproximadamente 60% do trabalho de modelagem em 
                projetos residenciais e comerciais. Dominar essa ferramenta é essencial para:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span>Aumentar significativamente sua produtividade</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span>Criar projetos mais precisos e detalhados</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span>Extrair quantitativos automáticos confiáveis</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* What You'll Learn */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              O que você vai aprender
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-revit-orange flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-700 pt-1">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Architecture Tab Overview */}
        <Card className="mb-12 border-0 shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">
                Aba Architecture
              </h2>
              <p className="text-slate-600 mb-6">
                A aba Architecture é onde você encontrará a ferramenta Wall. 
                Esta aba contém todas as ferramentas essenciais para modelagem 
                arquitetônica no Revit.
              </p>
              <div className="space-y-3">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <h3 className="font-semibold text-slate-800 mb-1">Build Panel</h3>
                  <p className="text-sm text-slate-600">Localização da ferramenta Wall</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <h3 className="font-semibold text-slate-800 mb-1">Atalho</h3>
                  <p className="text-sm text-slate-600">Tecla WA + Enter</p>
                </div>
              </div>
            </div>
            <div className="relative h-64 md:h-auto">
              <img
                src="https://images.pexels.com/photos/3862379/pexels-photo-3862379.jpeg"
                alt="Revit Interface"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex justify-end">
          <Link to="/selecao-familia">
            <Button size="lg" className="bg-revit-blue hover:bg-revit-blue-dark text-white">
              Próximo: Seleção de Família
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Introducao;
