import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, User, Clock, Award, Keyboard } from 'lucide-react';
import { courseInfo, sections } from '../data/mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/3862379/pexels-photo-3862379.jpeg)',
            filter: 'brightness(0.4)'
          }}
        />
        <div className="relative z-10 h-full flex items-center justify-center px-4">
          <div className="text-center text-white max-w-4xl">
            <div className="inline-block px-6 py-2 bg-revit-orange rounded-full mb-6">
              <span className="text-sm font-semibold">SENAI SP - Curso Revit 2026</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {courseInfo.title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-slate-200">
              Domine todas as técnicas e configurações da ferramenta Paredes
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{courseInfo.professor}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{courseInfo.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>{courseInfo.level}</span>
              </div>
            </div>
            <Link to="/introducao">
              <Button size="lg" className="bg-revit-orange hover:bg-revit-orange-dark text-white px-8 py-6 text-lg">
                Iniciar Aula
                <BookOpen className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Conteúdo da Aula
          </h2>
          <p className="text-xl text-slate-600">
            8 módulos completos para você se tornar expert em paredes no Revit
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((section, index) => {
            const Icon = require('lucide-react')[section.icon];
            return (
              <Link key={section.id} to={`/${section.slug}`}>
                <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-revit-blue">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-revit-blue to-revit-blue-dark flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-bold text-revit-orange">
                        Módulo {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{section.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-slate-600">
                      {section.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-revit-blue to-revit-blue-dark text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              O que você vai aprender
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Teoria Completa</h3>
              <p className="text-slate-200">
                Aprenda todos os conceitos fundamentais sobre paredes no Revit
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Prática Guiada</h3>
              <p className="text-slate-200">
                Tutoriais passo a passo com imagens que você pode substituir
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
                <Clock className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Referência Técnica</h3>
              <p className="text-slate-200">
                Tabelas completas com especificações técnicas das camadas
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
                <Keyboard className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Atalhos Completos</h3>
              <p className="text-slate-200">
                Todos os atalhos de teclado em português e inglês
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access to Shortcuts */}
      <section id="shortcuts-section" className="py-12 px-4 bg-slate-100">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Precisa de um Atalho Rápido?
          </h2>
          <p className="text-slate-600 mb-6">
            Acesse a tabela completa de atalhos do Revit para paredes no último módulo
          </p>
          <Link to="/especificacoes#shortcuts">
            <Button size="lg" className="bg-revit-blue hover:bg-revit-blue-dark text-white">
              <Keyboard className="mr-2 w-5 h-5" />
              Ver Todos os Atalhos
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
